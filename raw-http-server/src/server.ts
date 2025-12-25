import http, { IncomingMessage, ServerResponse } from "http";
import { parseRequest } from "./request";
import { parseJsonBody } from "./body";
import { Context } from "./context";

const server = http.createServer(
  async (req: IncomingMessage, res: ServerResponse) => {
    try {
      const parseReq = await parseRequest(req);
      const ctx = new Context(req, res, parseReq);

      //TEMP: inspect what we built
      console.log("METHOD:", parseReq.method);
      console.log("PATH:", parseReq.path);
      console.log("QUERY:", parseReq.query);
      console.log("HEADERS:", parseReq.headers);
      console.log("BODY:", parseReq.body?.toString() ?? null);

      const json = parseJsonBody(parseReq.body);
      console.log("JSON BODY:", json);

      res.statusCode = 200;
      res.setHeader("Content-Type", "application/json");
      res.end(
        JSON.stringify({
          ok: true,
          method: parseReq.method,
          path: parseReq.path,
          query: parseReq.query,
          hasBody: parseReq.body !== null,
        }),
      );
    } catch (err) {
      res.statusCode = 400;
      res.end(
        JSON.stringify({
          ok: false,
          error: err instanceof Error ? err.message : "unknown error",
        }),
      );
    }
  },
);

server.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
