import { Token } from "./tokens";
import { Provider } from "./providers";
import { getDeps } from "./reflect";
import { throws } from "node:assert";

export class Container {
  //All registered providers
  private providers = new Map<Token<any>, Provider<any>>();

  //Cache for singleton instances
  private singletons = new Map<Token<any>, any>();

  //Register a provider
  register<T>(token: Token<T>, provider: Provider<T>): void {
    this.providers.set(token, provider);
  }

  //Resolve a token

  resolve<T>(token: Token<T>, path: Token<any>[] = []): T {
    if (path.includes(token)) {
      const chain: string = [...path, token].map((t) => String(t)).join(" -> ");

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
      const depTokens = getDeps(Class);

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
