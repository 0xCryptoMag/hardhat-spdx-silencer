import type { HardhatPlugin } from 'hardhat/types/plugins';

const spdxSilencerPlugin: HardhatPlugin = {
	id: 'hardhat-spdx-silencer',
	hookHandlers: {
		solidity: () => import('./hooks/solidity.js')
	},
	npmPackage: 'hardhat-spdx-silencer'
};

export default spdxSilencerPlugin;
