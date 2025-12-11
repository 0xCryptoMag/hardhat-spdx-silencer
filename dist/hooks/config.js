import { resolvePluginConfig, validatePluginConfig } from '../config.js';
export default async () => {
    const handlers = {
        async validateUserConfig(userConfig) {
            return validatePluginConfig(userConfig);
        },
        async resolveUserConfig(userConfig, resolveConfigurationVariable, next) {
            const partiallyResolvedConfig = await next(userConfig, resolveConfigurationVariable);
            return resolvePluginConfig(userConfig, partiallyResolvedConfig);
        }
    };
    return handlers;
};
//# sourceMappingURL=config.js.map