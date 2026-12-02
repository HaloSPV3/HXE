import { RuleConfigSeverity } from '@commitlint/types';
import baseConfig from '@halospv3/hce.shared-config/commitlintConfig';

const scopes = {
  Campaign: 'Affects HXE.Campaign or its descendants.',
  CLI: 'Affects the HXE.CLI namespace.',
  commitlint: 'Affects this repo\'s commitlint config, esp. its commit scopes.',
  Common: 'Affects the HXE.Common namespace and its child classes.',
  Compiler: 'src/Compiler.cs',
  Console: 'src/Console.cs',
  contributing: 'Affects CONTRIBUTING.md',
  'conv-pr': 'Affects ".github/workflows/conv-pull-requests.yml".',
  deps: 'Affects dependencies bundled with or depended on by published packages and artifacts. '
    + 'For NuGet package/PackageReferences, this means anything that has "runtime", "native" or '
    + '"contentfiles" included.',
  'deps-dev': 'Affects dependencies used by CI, dev environments, or the build system(s); '
    + 'but are not required at runtime nor bundled with or statically linked into the published '
    + 'binaries or packages. For NuGet packages/PackageReferences, this would be anything with'
    + 'PrivateAssets="All" and no "runtime", "native", or "contentfiles" to be included in output.',
  Difficulty: 'src/Difficulty.cs',
  Exceptions: 'src/Exceptions/**',
  File: 'src/File.cs',
  HCE: 'Affects the HXE.HCE namespace or its descendants.',
  Installer: 'src/Installer.cs',
  Kernel: 'src/Kernel.cs',
  Latest: 'src/Latest.cs',
  Manifest: 'src/Manifest.cs',
  MCC: 'Affects "src/MCC/**" or src/assets/343I_DER.cer',
  Net: 'src/Net/**',
  OpenSauce: 'src/OpenSauce.cs',
  Options: 'src/Options.cs',
  Patcher: 'src/Patcher.cs',
  Paths: 'src/Paths.cs',
  Positions: 'src/Positions.*',
  Process: 'src/Process.cs',
  README: 'Affects README.md or any other README documents.',
  Registry: 'src/Registry.cs',
  release: 'Reserved for release commits.',
  Settings: 'src/Settings*',
  SFX: 'Affects the HXE.SFX class or other symbols in its source file.',
  SPV3: 'src/SPV3/*',
  Status: 'src/Status.cs',
  Steam: 'src/Steam/Libraries.cs',
  TODO: 'Affects TODO.md or any todo comments.',
  Update: 'src/Update.cs',
  vscode: 'Affects anything in the .vscode directory.',
};

const config: import('@commitlint/types').UserConfig = {
  ...baseConfig,
  rules: {
    ...baseConfig.rules,
    'scope-enum': [
      RuleConfigSeverity.Error,
      'always',
      (Reflect.ownKeys(scopes)) as (keyof typeof scopes)[],
    ],
  },
};

export default config;
