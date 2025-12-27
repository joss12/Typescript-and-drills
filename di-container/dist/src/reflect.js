"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineDeps = defineDeps;
exports.getDeps = getDeps;
const deps = new Map();
function defineDeps(target, dependencies) {
    deps.set(target, dependencies);
}
function getDeps(target) {
    return deps.get(target) ?? [];
}
