/**
 * Core module - Engine, tool system, command system, state management
 *
 * This module contains the foundational abstractions that power Claude Code:
 * - engine/    : Query processing, message handling, context building
 * - tools/     : Tool type definitions, registry, and core tools (Think, ToolSearch, etc.)
 * - commands/  : Command registry and built-in command definitions
 * - tasks/     : Task types and lifecycle management
 * - permissions/: Permission system (deny rules, capability checks)
 * - state/     : Global state store (AppState, AppStateStore)
 * - services/  : Core services (claude API, token estimation, tool summaries)
 * - utils/     : Core utilities (messages, model, effort, thinking, etc.)
 */

// Engine
export { QueryEngine } from './engine/QueryEngine.js';

// Tool system
export type { Tool, Tools, ToolInputJSONSchema, ToolPermissionContext } from './tools/Tool.js';
export { getTools, getAllBaseTools } from './tools/registry.js';

// Command system
export { getCommands, filterCommandsForRemoteMode } from './commands/registry.js';

// Task system
export type { Task } from './tasks/Task.js';

// Permissions
export { checkPermission } from './permissions/permissions.js';

// State
export { useAppState } from './state/AppState.js';
