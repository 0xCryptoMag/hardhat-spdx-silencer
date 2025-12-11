# hardhat-spdx-silencer

Hardhat plugin to automatically add SPDX license identifiers to Solidity files, preventing compiler warnings about missing license identifiers.

## Installation

```bash
npm install --save-dev hardhat-spdx-silencer
# or
pnpm add -D hardhat-spdx-silencer
# or
yarn add -D hardhat-spdx-silencer
```

## Usage

### Add the plugin to your `hardhat.config.ts`

```typescript
import { HardhatUserConfig } from 'hardhat/config';
import spdxSilencer from 'hardhat-spdx-silencer';

const config: HardhatUserConfig = {
	plugins: [spdxSilencer]
	// ... rest of config
};

export default config;
```

That's it! The plugin will automatically add `// SPDX-License-Identifier: UNLICENSED` to any Solidity file that doesn't already have an SPDX license identifier during compilation.

## How It Works

The plugin uses Hardhat's `readSourceFile` hook to intercept file reads during compilation. When a Solidity file is read:

1. If the file doesn't contain an SPDX-License-Identifier (case-insensitive check), it adds `// SPDX-License-Identifier: UNLICENSED` at the beginning of the file
2. Files that already have an SPDX identifier are left unchanged
3. Non-Solidity files are ignored

The identifier is added automatically during normal compilation (`npx hardhat compile` or `npx hardhat build`). No special commands or configuration are needed.

## Requirements

-   Hardhat ^3.0.15
-   Node.js (see Hardhat requirements)

## License

ISC

## Author

0xCryptoMag
