import type { Tool } from '../../../../core/tools/Tool.js'
import { AgentTool } from '../../../agents/tools/AgentTool/AgentTool.js'
import { BashTool } from '../BashTool/BashTool.js'
import { FileEditTool } from '../../../editor/tools/FileEditTool/FileEditTool.js'
import { FileReadTool } from '../../../filesystem/tools/FileReadTool/FileReadTool.js'
import { FileWriteTool } from '../../../filesystem/tools/FileWriteTool/FileWriteTool.js'
import { GlobTool } from '../../../filesystem/tools/GlobTool/GlobTool.js'
import { GrepTool } from '../../../filesystem/tools/GrepTool/GrepTool.js'
import { NotebookEditTool } from '../../../editor/tools/NotebookEditTool/NotebookEditTool.js'

let _primitiveTools: readonly Tool[] | undefined

/**
 * Primitive tools hidden from direct model use when REPL mode is on
 * (REPL_ONLY_TOOLS) but still accessible inside the REPL VM context.
 * Exported so display-side code (collapseReadSearch, renderers) can
 * classify/render virtual messages for these tools even when they're
 * absent from the filtered execution tools list.
 *
 * Lazy getter — the import chain collapseReadSearch.ts → primitiveTools.ts
 * → FileReadTool.tsx → ... loops back through the tool registry, so a
 * top-level const hits "Cannot access before initialization". Deferring
 * to call time avoids the TDZ.
 *
 * Referenced directly rather than via getAllBaseTools() because that
 * excludes Glob/Grep when hasEmbeddedSearchTools() is true.
 */
export function getReplPrimitiveTools(): readonly Tool[] {
  return (_primitiveTools ??= [
    FileReadTool,
    FileWriteTool,
    FileEditTool,
    GlobTool,
    GrepTool,
    BashTool,
    NotebookEditTool,
    AgentTool,
  ])
}
