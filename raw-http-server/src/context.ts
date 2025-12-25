import { IncomingMessage, ServerResponse } from "http";
import { ParseRequest } from "./request";

export class Context {
  req: IncomingMessage;
  res: ServerResponse;

  request: ParseRequest;

  params: Record<string, string> = {};
  state: Record<string, unknown> = {};

  constructor(
    req: IncomingMessage,
    res: ServerResponse,
    request: ParseRequest,
  ) {
    this.req = req;
    this.res = res;
    this.request = request;
  }

  // ---- Response helpers -----

  status(code: number) {
    this.res.statusCode = code;
    return this;
  }

  json(data: unknown) {
    this.res.setHeader("Content-Type", "application/json");
    this.res.end(JSON.stringify(data));
  }

  text(data: string) {
    this.res.setHeader("Content-Type", "text/plain");
    this.res.end(data);
  }
}
