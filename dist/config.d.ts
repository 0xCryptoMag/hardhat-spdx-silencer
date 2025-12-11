import { HardhatUserConfig } from 'hardhat/config';
import { HardhatConfig } from 'hardhat/types/config';
import { HardhatUserConfigValidationError } from 'hardhat/types/hooks';
import { z } from 'zod/v4';
declare const pragmaOverrideSchema: z.ZodArray<z.ZodIntersection<z.ZodObject<{
    override: z.ZodString;
}, z.core.$strip>, z.ZodUnion<[z.ZodObject<{
    pathGlobs: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>, z.ZodObject<{
    stalePragmas: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>]>>>;
export type PragmaOverride = z.infer<typeof pragmaOverrideSchema>;
export declare function validatePluginConfig(userConfig: HardhatUserConfig): Promise<HardhatUserConfigValidationError[]>;
export declare function resolvePluginConfig(userConfig: HardhatUserConfig, partiallyResolvedConfig: HardhatConfig): Promise<HardhatConfig>;
export {};
//# sourceMappingURL=config.d.ts.map