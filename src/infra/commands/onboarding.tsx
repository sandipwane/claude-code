import * as React from 'react'
import type { Command } from '../../features/shell/utils/bash/commands.js'
import { Onboarding } from '../../ui/components/Onboarding.js'
import { clearTerminal } from '../utils/terminal.js'
import { getGlobalConfig, saveGlobalConfig } from '../../features/editor/services/lsp/config.js'
import { clearConversation } from '../../features/session/commands/clear.js'

export default {
  type: 'local-jsx',
  name: 'onboarding',
  description: '[ANT-ONLY] Run through the onboarding flow',
  isEnabled: process.env.USER_TYPE === 'ant',
  isHidden: false,
  async call(onDone, context) {
    await clearTerminal()
    const config = getGlobalConfig()
    saveGlobalConfig({
      ...config,
      theme: 'dark',
    })

    return (
      <Onboarding
        onDone={async () => {
          clearConversation(context)
          onDone()
        }}
      />
    )
  },
  userFacingName() {
    return 'onboarding'
  },
} satisfies Command
