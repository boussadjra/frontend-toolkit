import { ref, onMounted } from 'vue'
import { createHighlighter, type Highlighter } from 'shiki'

let highlighterPromise: Promise<Highlighter> | null = null

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['github-dark', 'github-light'],
      langs: ['html']
    })
  }
  return highlighterPromise
}

export function useHighlighter() {
  const html = ref('')
  const loading = ref(false)

  async function highlight(code: string) {
    loading.value = true
    try {
      const highlighter = await getHighlighter()
      html.value = highlighter.codeToHtml(code, {
        lang: 'html',
        themes: {
          light: 'github-light',
          dark: 'github-dark'
        }
      })
    } finally {
      loading.value = false
    }
  }

  return { html, loading, highlight }
}
