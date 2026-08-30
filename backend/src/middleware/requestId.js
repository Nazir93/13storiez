import { randomUUID } from "crypto";

export function requestId(req, res, next) {
  const incoming = req.header("x-request-id");
  const id =
    incoming && /^[a-zA-Z0-9\-_.]{8,64}$/.test(incoming)
      ? incoming
      : randomUUID();
  req.requestId = id;
  res.setHeader("X-Request-Id", id);
  next();
}
