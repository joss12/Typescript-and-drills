"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Container = void 0;
const reflect_1 = require("./reflect");
class Container {
    //All registered providers
    providers = new Map();
    //Cache for singleton instances
    singletons = new Map();
    //Register a provider
    register(token, provider) {
        this.providers.set(token, provider);
    }
    //Resolve a token
    resolve(token, path = []) {
        if (path.includes(token)) {
            const chain = [...path, token].map((t) => String(t)).join(" -> ");
            throw new Error(`Circular dependency detected: ${chain}`);
        }
        const provider = this.providers.get(token);
        if (!provider) {
            throw new Error(`No provider found for token`);
        }
        // ---- VALUE PROVIDER ----
        if ("useValue" in provider) {
            return provider.useValue;
        }
        // ---- FACTORY PROVIDER ----
        if ("useFactory" in provider) {
            return provider.useFactory(this);
        }
        // ---- CLASS PROVIDER ----
        if ("useClass" in provider) {
            const scope = provider.scope ?? "singleton";
            //Return cached singleton if exists
            if (scope === "singleton" && this.singletons.has(token)) {
                return this.singletons.get(token);
            }
            const Class = provider.useClass;
            // Resolve constructor dependencies
            const depTokens = (0, reflect_1.getDeps)(Class);
            const args = depTokens.map((dep) => this.resolve(dep, [...path, token]));
            //Create instance
            const instance = new Class(...args);
            //Cache singleton
            if (scope === "singleton") {
                this.singletons.set(token, instance);
            }
            return instance;
        }
        //safety net (should never happend)
        throw new Error(`Unsupported provider type`);
    }
}
exports.Container = Container;
