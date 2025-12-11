import './type-extensions.js';
const pragmaOverridePlugin = {
    id: 'pragma-override',
    hookHandlers: {
        config: () => import('./hooks/config.js'),
        solidity: () => import('./hooks/solidity.js')
    },
    npmPackage: 'pragma-override'
};
export default pragmaOverridePlugin;
//# sourceMappingURL=index.js.map