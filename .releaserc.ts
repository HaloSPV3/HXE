/// <reference types="@halospv3/hce.shared-config/semantic-release__commit-analyzer" />
/// <reference types="@halospv3/hce.shared-config/semantic-release__exec" />
import { getConfig } from '@halospv3/hce.shared-config/semanticReleaseConfigDotnet';
import type { Options } from 'semantic-release';
import type { PluginSpecSRCommitAnalyzer, PluginSpecSRExec, PluginSpecSRReleaseNotesGen } from '@halospv3/hce.shared-config/semanticReleaseConfig';
import type { RuleObjects } from '@semantic-release/commit-analyzer';
import { exit } from 'node:process';

const projectsToPublish = ['./src/HXE.csproj'];
const projectsToPackAndPush = projectsToPublish;

const config: Options = await getConfig(
  projectsToPublish,
  projectsToPackAndPush,
// eslint-disable-next-line unicorn/prefer-await
).catch((error: unknown) => {
  console.error(Error.isError(error)
    ? error
    : new Error('unknown error', { cause: error }));
  exit(1);
});

config.branches ??= [];
if (typeof config.branches === 'string' || !('find' in config.branches))
  config.branches = [config.branches];
const developmentBranch = config.branches.find(branch =>
  typeof branch !== 'string' && branch.name === 'develop') as Exclude<typeof config.branches[number], string>;
developmentBranch.prerelease = 'alpha';
const sRCA = config.plugins?.find<PluginSpecSRCommitAnalyzer>(
  (p): p is PluginSpecSRCommitAnalyzer => p[0] === '@semantic-release/commit-analyzer',
);
if (sRCA) {
  const releaseRules = (
    typeof sRCA[1].releaseRules === 'string'
      ? (await import(sRCA[1].releaseRules) as (Exclude<typeof sRCA[1]['releaseRules'], string>))
      : sRCA[1].releaseRules
  ) ?? [];
  sRCA[1].releaseRules = [
    ...releaseRules,
    { type: 'revert', subject: '!(feat|fix|perf)', release: false },
    { type: 'revert', subject: '(build|chore|ci|docs|refactor|revert|style|test)', release: false },
  ] as RuleObjects.ConventionalCommits[];
}

const releaseNotesGen = config.plugins?.find<PluginSpecSRReleaseNotesGen>(
  (p): p is PluginSpecSRReleaseNotesGen => p[0] === '@semantic-release/release-notes-generator',
);
if (releaseNotesGen) {
  releaseNotesGen[1].preset = 'conventionalcommits';
}

const exec = config.plugins?.find<PluginSpecSRExec>(
  (p): p is PluginSpecSRExec => p[0] === '@semantic-release/exec',
);
if (exec) {
  // maybe this should be done from HCE.Shared...
  const writeReleaseNotesCommand = 'yarn node -e \'fs.writeFileSync("./RELEASE-NOTES.md", "${nextRelease.notes}", { encoding: "utf8" })\'';
  exec[1].generateNotesCmd = exec[1].generateNotesCmd == undefined || exec[1].generateNotesCmd.length === 0
    ? exec[1].generateNotesCmd = writeReleaseNotesCommand
    : exec[1].generateNotesCmd = exec[1].generateNotesCmd + ' && ' + writeReleaseNotesCommand;
}
export default config;
