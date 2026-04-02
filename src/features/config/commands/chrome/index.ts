import { getIsNonInteractiveSession } from '../../../../infra/bootstrap/state.js'
import type { Command } from '../../../shell/utils/bash/commands.js'

const command: Command = {
  name: 'chrome',
  description: 'Claude in Chrome (Beta) settings',
  availability: ['claude-ai'],
  isEnabled: () => !getIsNonInteractiveSession(),
  type: 'local-jsx',
  load: () => import('./chrome.js'),
}

export default command
