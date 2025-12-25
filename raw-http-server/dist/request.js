"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseRequest = parseRequest;
const url_1 = require("url");
const MAX_BODY_SIZE = 1 * 1024 * 1024;
function parseRequest(req) {
    return new Promise((resolve, reject) => {
        if (!req.method) {
            return reject(new Error("HTTP method is missing"));
        }
        if (!req.url) {
            return reject(new Error("Request URL is missing"));
        }
        const url = new url_1.URL(req.url, "http://localhost");
        const path = url.pathname;
        const query = {};
        for (const [key, value] of url.searchParams.entries()) {
            query[key] = value;
        }
        const headers = req.headers;
        const chunks = [];
        let totalSize = 0;
        req.on("data", (chunk) => {
            totalSize += chunk.length;
            let aborted = false;
            if (totalSize > MAX_BODY_SIZE) {
                aborted = true;
                req.destroy();
                return reject(new Error("Request body too large"));
            }
            if (aborted)
                return;
            chunks.push(chunk);
        });
        req.on("end", () => {
            resolve({
                method: req.method,
                path,
                query,
                headers,
                body: chunks.length ? Buffer.concat(chunks) : null,
            });
        });
        req.on("error", reject);
    });
}
//# sourceMappingURL=request.js.map