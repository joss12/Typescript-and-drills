import { Context } from "./context";

type Handler = (ctx: Context) => Promise<void> | void;

interface Route {
  method: string;
  segments: string[];
  handler: Handler;
}

export class Router {
  private routes: Route[] = [];

  register(method: string, path: string, handler: Handler) {
    const segments = path.split("/").filter(Boolean);
    this.routes.push({ method, segments, handler });
  }

  match(method: string, path: string) {
    const reqSegments = path.split("/").filter(Boolean);

    for (const route of this.routes) {
      if (route.method !== method) continue;
      if (route.segments.length !== reqSegments.length) continue;

      const params: Record<string, string> = {};
      let matched = true;

      for (let i = 0; i < route.segments.length; i++) {
        const routeSeg = route.segments[i];
        const reqSeg = reqSegments[i];

        if (routeSeg.startsWith(":")) {
          params[routeSeg.slice(1)] = reqSeg;
        } else if (routeSeg !== reqSeg) {
          matched = false;
          break;
        }
      }

      if (matched) {
        return { handler: route.handler, params };
      }
    }
    return null;
  }
}
