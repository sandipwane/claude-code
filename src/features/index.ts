/**
 * Features module - Domain-driven feature modules
 *
 * Each feature is a self-contained module with its own:
 * - tools/      : Tool implementations
 * - commands/   : Slash commands
 * - services/   : Background services
 * - utils/      : Domain-specific utilities
 * - components/  : UI components (when applicable)
 *
 * Feature modules:
 * - agents/      : Multi-agent system (AgentTool, SendMessage, Teams, Swarms)
 * - auth/        : Authentication (OAuth, login/logout, secure storage)
 * - bridge/      : Bridge mode for web integration
 * - buddy/       : Buddy companion system
 * - config/      : Configuration & settings management
 * - editor/      : File editing, diffs, LSP integration
 * - filesystem/  : File operations, search (Glob, Grep, Read)
 * - git/         : Git operations (branch, commit, diff, rewind)
 * - github/      : GitHub integration (PRs, issues, reviews)
 * - interaction/ : User interaction (AskUserQuestion, stickers, images)
 * - mcp/         : Model Context Protocol integration
 * - memory/      : Memory, context, and knowledge management
 * - planning/    : Planning mode (EnterPlanMode, ExitPlanMode)
 * - plugins/     : Plugin system and marketplace
 * - scheduling/  : Scheduling tools (Sleep, Cron, RemoteTrigger)
 * - session/     : Session lifecycle (resume, share, export, compact)
 * - shell/       : Shell execution (Bash, PowerShell, REPL)
 * - skills/      : Skill system (bundled + user-defined)
 * - tasks/       : Background task management (create, monitor, stop)
 * - vim/         : Vim integration
 * - voice/       : Voice mode
 * - web/         : Web tools (fetch, search)
 * - worktree/    : Git worktree management
 */
