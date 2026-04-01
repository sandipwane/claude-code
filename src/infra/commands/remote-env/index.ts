import type { Command } from '../../../features/shell/utils/bash/commands.js'
import { isPolicyAllowed } from '../../policyLimits/index.js'
import { isClaudeAISubscriber } from '../../../shared/types/generated/events_mono/common/v1/auth.js'

export default {
  type: 'local-jsx',
  name: 'remote-env',
  description: 'Configure the default remote environment for teleport sessions',
  isEnabled: () =>
    isClaudeAISubscriber() && isPolicyAllowed('allow_remote_sessions'),
  get isHidden() {
    return !isClaudeAISubscriber() || !isPolicyAllowed('allow_remote_sessions')
  },
  load: () => import('./remote-env.js'),
} satisfies Command
