import type { Command } from '../../../features/shell/utils/bash/commands.js'
import { getSubscriptionType } from '../../../shared/types/generated/events_mono/common/v1/auth.js'
import { isEnvTruthy } from '../../../features/config/utils/envUtils.js'

const upgrade = {
  type: 'local-jsx',
  name: 'upgrade',
  description: 'Upgrade to Max for higher rate limits and more Opus',
  availability: ['claude-ai'],
  isEnabled: () =>
    !isEnvTruthy(process.env.DISABLE_UPGRADE_COMMAND) &&
    getSubscriptionType() !== 'enterprise',
  load: () => import('./upgrade.js'),
} satisfies Command

export default upgrade
