import type { Command } from '../../../shell/utils/bash/commands.js'
import { isConsumerSubscriber } from '../../../../shared/types/generated/events_mono/common/v1/auth.js'

const privacySettings = {
  type: 'local-jsx',
  name: 'privacy-settings',
  description: 'View and update your privacy settings',
  isEnabled: () => {
    return isConsumerSubscriber()
  },
  load: () => import('./privacy-settings.js'),
} satisfies Command

export default privacySettings
