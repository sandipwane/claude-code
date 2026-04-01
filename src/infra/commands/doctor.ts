import React from 'react'
import type { Command } from '../../features/shell/utils/bash/commands.js'
import { Doctor } from '../../ui/screens/Doctor.js'

const doctor: Command = {
  name: 'doctor',
  description: 'Checks the health of your Claude Code installation',
  isEnabled: true,
  isHidden: false,
  userFacingName() {
    return 'doctor'
  },
  type: 'local-jsx',
  call(onDone) {
    const element = React.createElement(Doctor, {
      onDone,
      doctorMode: true,
    })
    return Promise.resolve(element)
  },
}

export default doctor
