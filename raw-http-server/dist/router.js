"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Router = void 0;
class Router {
    routes = [];
    register(method, path, handler) {
        const segments = path.split("/").filter(Boolean);
        this.routes.push({ method, segments, handler });
    }
    match(method, path) {
        const reqSegments = path.split("/").filter(Boolean);
        for (const route of this.routes) {
            if (route.method !== method)
                continue;
            if (route.segments.length !== reqSegments.length)
                continue;
            const params = {};
            let matched = true;
            for (let i = 0; i < route.segments.length; i++) {
                const routeSeg = route.segments[i];
                const reqSeg = reqSegments[i];
                if (routeSeg.startsWith(":")) {
                    params[routeSeg.slice(1)] = reqSeg;
                }
                else if (routeSeg !== reqSeg) {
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
exports.Router = Router;
//# sourceMappingURL=router.js.map