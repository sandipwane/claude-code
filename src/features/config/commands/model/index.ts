import type { Command } from '../../../shell/utils/bash/commands.js'
import { shouldInferenceConfigCommandBeImmediate } from '../../../../ui/utils/immediateCommand.js'
import { getMainLoopModel, renderModelName } from './model.js'

export default {
  type: 'local-jsx',
  name: 'model',
  get description() {
    return `Set the AI model for Claude Code (currently ${renderModelName(getMainLoopModel())})`
  },
  argumentHint: '[model]',
  get immediate() {
    return shouldInferenceConfigCommandBeImmediate()
  },
  load: () => import('./model.js'),
} satisfies Command
