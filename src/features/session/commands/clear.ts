import { Command } from '../../shell/utils/bash/commands.js'
import { getMessagesSetter } from '../../../shared/constants/messages.js'
import { getContext } from '../../memory/utils/context.js'
import { getCodeStyle } from '../../../ui/utils/style.js'
import { clearTerminal } from '../../../ui/ink/terminal.js'
import { getOriginalCwd, setCwd } from '../../../infra/bootstrap/state.js'
import { Message } from '../../../core/engine/query.js'

export async function clearConversation(context: {
  setForkConvoWithMessagesOnTheNextRender: (
    forkConvoWithMessages: Message[],
  ) => void
}) {
  await clearTerminal()
  getMessagesSetter()([])
  context.setForkConvoWithMessagesOnTheNextRender([])
  getContext.cache.clear?.()
  getCodeStyle.cache.clear?.()
  await setCwd(getOriginalCwd())
}

const clear = {
  type: 'local',
  name: 'clear',
  description: 'Clear conversation history and free up context',
  isEnabled: true,
  isHidden: false,
  async call(_, context) {
    clearConversation(context)
    return ''
  },
  userFacingName() {
    return 'clear'
  },
} satisfies Command

export default clear
