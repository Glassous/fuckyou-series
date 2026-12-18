import { createMarkdown } from '@fuckyou/template/markdown'
import { solutionTreePlugin } from './solutionTree'

const renderer = createMarkdown()
renderer.md.use(solutionTreePlugin)

export const algorithmMarkdown = renderer
