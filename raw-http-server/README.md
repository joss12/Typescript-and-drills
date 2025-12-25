This project is a from-scratch implementation of the transport and execution core of a backend framework, built directly on top of Node.js native HTTP primitives using TypeScript in strict mode.

Instead of relying on Express, Fastify, or other abstractions, the project focuses on understanding how backend frameworks actually work internally: how HTTP requests are received as streams, how request bodies are safely consumed, how routing and middleware execution are structured, and how global error handling is implemented.




Architecture Overview


Incoming HTTP Request (stream)
        ↓
parseRequest (method, path, headers, body)
        ↓
Context (ctx abstraction)
        ↓
Router (method + path matching)
        ↓
Middleware chain (onion model)
        ↓
Handler
        ↓
Response helpers (ctx.json / ctx.text)

Project structure:

raw-http-server/
├── src/
│   ├── server.ts        # HTTP server bootstrap
│   ├── request.ts       # Stream-based request parsing
│   ├── body.ts          # JSON decoding (separate layer)
│   ├── router.ts        # Path & method matching
│   ├── middleware.ts   # Middleware composition engine
│   ├── context.ts       # ctx abstraction
│   └── types.ts         # Shared type contracts (minimal)
│
├── tsconfig.json
├── package.json
└── README.md


1. Initialize the project
npm init -y

2. Install development dependencies
npm install -D typescript ts-node @types/node

3. TypeScript configuration
npx tsc --init

Scripts:
npm run dev     # Run server with ts-node
npm run build   # Compile TypeScript to dist/
npm start       # Run compiled JavaScript


Basic GET request:
curl http://localhost:3000/health

Query string parsing:
curl "http://localhost:3000/test?x=1&y=2"

JSON body handling:
curl -X POST http://localhost:3000/test \
  -H "Content-Type: application/json" \
  -d '{"a":1}'


Large payload / DOS guard test:
head -c 2000000 /dev/zero | curl -X POST http://localhost:3000 -d @-

