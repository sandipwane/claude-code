/**
 * Infrastructure module - System-level services and bootstrapping
 *
 * - cli/          : CLI handlers and transports
 * - bootstrap/    : Application bootstrap state
 * - entrypoints/  : Application entry points and SDK types
 * - migrations/   : Database/state migrations
 * - analytics/    : Telemetry, event logging, GrowthBook
 * - api/          : Anthropic API client and helpers
 * - policyLimits/ : Rate limiting and policy enforcement
 * - tips/         : Feature tips system
 * - server/       : Server mode
 * - proxy/        : Upstream proxy configuration
 * - remote/       : Remote session management
 * - native-ts/    : Native TypeScript modules (color-diff, file-index, yoga-layout)
 * - services/     : Infrastructure services (sentry, statsig, rate limits)
 * - commands/     : Infrastructure commands (doctor, help, status, upgrade, etc.)
 * - utils/        : System utilities (logging, debugging, platform, process)
 */

export { init } from './entrypoints/init.js';
