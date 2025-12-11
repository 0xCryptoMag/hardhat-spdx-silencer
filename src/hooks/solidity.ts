import type { SolidityHooks } from 'hardhat/types/hooks';

export default async (): Promise<Partial<SolidityHooks>> => {
	const handlers: Partial<SolidityHooks> = {
		async readSourceFile(context, absolutePath, next) {
			const fileContent = await next(context, absolutePath);

			if (!absolutePath.endsWith('.sol')) {
				return fileContent;
			}

			if (!/SPDX-License-Identifier/i.test(fileContent)) {
				const lines = fileContent.split('\n');
				lines.unshift('// SPDX-License-Identifier: UNLICENSED');

				return lines.join('\n');
			}
			return fileContent;
		}
	};

	return handlers;
};
