import type { Command } from '../../features/shell/utils/bash/commands.js'
import { formatTotalCost } from '../../core/engine/cost-tracker.js'

const cost = {
  type: 'local',
  name: 'cost',
  description: 'Show the total cost and duration of the current session',
  isEnabled: true,
  isHidden: false,
  async call() {
    return formatTotalCost()
  },
  userFacingName() {
    return 'cost'
  },
} satisfies Command

export default cost
