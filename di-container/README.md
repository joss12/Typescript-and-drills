# Project 2 — Dependency Injection (DI) Container from First Principles

## Overview

This project is a **from-scratch implementation of a Dependency Injection (DI) container** in **Node.js + TypeScript (strict mode)**.

The goal is **not** to replicate NestJS or Angular APIs, but to **understand the internal mechanics** of DI systems:

- How dependencies are discovered
- How object graphs are resolved
- How lifetimes (scopes) actually work
- Why circular dependencies are dangerous
- Why DI improves testability and architecture

Everything is implemented **explicitly**, without decorators or reflection magic.

---

## What This Project Is (and Is Not)

### ✅ This project **is**
- A learning-focused DI container
- A framework-core level implementation
- A clear model of IoC (Inversion of Control)

### ❌ This project **is not**
- A production-ready DI framework
- A NestJS replacement
- A decorator-heavy abstraction

---

## High-Level Architecture

```
        ┌────────────┐
        │  Container │
        └─────┬──────┘
              │ resolve(Token)
              ▼
        ┌────────────┐
        │  Provider  │
        └─────┬──────┘
              │
   ┌──────────┼───────────┐
   ▼          ▼           ▼
useValue   useFactory   useClass
                           │
                           ▼
                  Constructor Injection
                           │
                           ▼
                   Dependency Graph
```

---

## Core Concepts

### 1. Inversion of Control (IoC)

**Without DI:**
```ts
const repo = new UserRepo(new Logger());
const service = new UserService(repo);
```

**With DI:**
```ts
const service = container.resolve(UserService);
```

> The container controls *how* objects are created.
> Your application controls *what* it needs.

This inversion is what makes systems **testable, replaceable, and scalable**.

---

## Tokens

A **token** is the identity of a dependency.

In this project, a token can be:
- a **class constructor**, or
- a **symbol**

```ts
export type Token<T> = symbol | (new (...args: any[]) => T);
```

Why tokens matter:
- They decouple implementation from usage
- They allow aliases and abstractions
- They avoid global singletons

---

## Providers

Providers describe **how to obtain a value** for a token.

### Value Provider
```ts
{
  provide: CONFIG,
  useValue: { env: "dev" }
}
```

### Factory Provider
```ts
{
  provide: ID,
  useFactory: (container) => Math.random()
}
```

### Class Provider
```ts
{
  provide: UserService,
  useClass: UserService,
  scope: "singleton"
}
```

The container **never guesses**. Everything is explicit.

---

## Dependency Metadata (No Decorators)

Dependencies are defined manually:

```ts
defineDeps(UserService, [UserRepo]);
defineDeps(UserRepo, [Logger]);
```

Internally, this creates:

```
UserService → UserRepo → Logger
```

This mimics what decorators + reflect-metadata do internally, but keeps the logic visible.

---

## Dependency Graph Resolution

When resolving a class, the container:

1. Looks up the provider
2. Reads its dependencies
3. Resolves each dependency recursively
4. Instantiates the class

Diagram:

```
resolve(UserService)
   ↓
resolve(UserRepo)
   ↓
resolve(Logger)
   ↓
new Logger()
   ↑
new UserRepo(logger)
   ↑
new UserService(repo)
```

This is **depth-first graph traversal**.

---

## Scopes (Lifetimes)

### Singleton (Default)
- One instance per container
- Cached after first creation

```ts
scope: "singleton"
```

Used for:
- loggers
- database connections
- configuration

---

### Transient
- New instance on every resolution

```ts
scope: "transient"
```

Used for:
- stateful services
- per-operation logic

---

## Critical DI Rule (Very Important)

> **A transient dependency injected into a singleton becomes effectively singleton.**

Example:

```
SingletonA → TransientB
```

Result:
- `TransientB` is created **once**, captured by `SingletonA`

This is **not a bug** — it is how DI systems work.

Diagram:

```
resolve(A)
  └─ resolve(B)  ← created once
resolve(A)
  └─ cached A → same B
```

To get a new `B` each time, **A must also be transient**.

---

## Circular Dependency Detection

Example:
```ts
class A { constructor(b: B) {} }
class B { constructor(a: A) {} }
```

Graph:
```
A → B → A
```

Without detection:
- infinite recursion
- stack overflow

### Detection Strategy

The container tracks the **resolution path**:

```
[A] → [A, B] → [A, B, A] ❌
```

When a token already exists in the path:

```txt
Circular dependency detected: A -> B -> A
```

This makes DI errors **actionable**, not mysterious.

---

## Why This Project Matters

After completing this project, you can:

- Understand NestJS internals without fear
- Debug DI-related production bugs
- Explain IoC clearly in interviews
- Design testable backend systems

Most developers **use DI**.

You now **understand DI**.

---

## Project Status

✅ Dependency Injection Container — **Complete**

Core features implemented:
- Token-based resolution
- Value / Factory / Class providers
- Constructor injection
- Recursive dependency graphs
- Singleton & transient scopes
- Circular dependency detection

---

## Next Step

This project intentionally stops here.

Next recommended project:

**Project 3 — JWT Authentication from Scratch**
- cryptography fundamentals
- stateless auth
- real backend security pitfalls

---

*This project is a learning artifact. Freeze it. Keep it. Revisit it when reading framework source code.*


