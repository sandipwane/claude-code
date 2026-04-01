import { Command } from '../../features/shell/utils/bash/commands.js'
import { Bug } from '../../ui/components/Bug.js'
import * as React from 'react'
import { PRODUCT_NAME } from '../../shared/constants/product.js'

const bug = {
  type: 'local-jsx',
  name: 'bug',
  description: `Submit feedback about ${PRODUCT_NAME}`,
  isEnabled: true,
  isHidden: false,
  async call(onDone) {
    return <Bug onDone={onDone} />
  },
  userFacingName() {
    return 'bug'
  },
} satisfies Command

export default bug
