"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseJsonBody = parseJsonBody;
function parseJsonBody(body) {
    if (!body)
        return null;
    try {
        return JSON.parse(body.toString("utf-8"));
    }
    catch {
        throw new Error("invalid JSON body");
    }
}
//# sourceMappingURL=body.js.map