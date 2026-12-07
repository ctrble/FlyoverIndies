import { defineSingleton, defineConfig } from '@content-collections/core'
import { z } from 'zod'

const intro = defineSingleton({
  name: 'intro',
  filePath: './src/static-content/intro.md',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    content: z.string(),
  }),
})

export default defineConfig({
  content: [intro],
})
