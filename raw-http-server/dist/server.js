"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const request_1 = require("./request");
const body_1 = require("./body");
const context_1 = require("./context");
const server = http_1.default.createServer(async (req, res) => {
    try {
        const parseReq = await (0, request_1.parseRequest)(req);
        const ctx = new context_1.Context(req, res, parseReq);
        //TEMP: inspect what we built
        console.log("METHOD:", parseReq.method);
        console.log("PATH:", parseReq.path);
        console.log("QUERY:", parseReq.query);
        console.log("HEADERS:", parseReq.headers);
        console.log("BODY:", parseReq.body?.toString() ?? null);
        const json = (0, body_1.parseJsonBody)(parseReq.body);
        console.log("JSON BODY:", json);
        res.statusCode = 200;
        res.setHeader("Content-Type", "application/json");
        res.end(JSON.stringify({
            ok: true,
            method: parseReq.method,
            path: parseReq.path,
            query: parseReq.query,
            hasBody: parseReq.body !== null,
        }));
    }
    catch (err) {
        res.statusCode = 400;
        res.end(JSON.stringify({
            ok: false,
            error: err instanceof Error ? err.message : "unknown error",
        }));
    }
});
server.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
//# sourceMappingURL=server.js.map