import { ref } from 'vue'

type MinimalHighlighter = {
  codeToHtml: (
    code: string,
    options: {
      lang: string
      themes: {
        light: string
        dark: string
      }
    }
  ) => string
}

let highlighterPromise: Promise<MinimalHighlighter> | null = null

function getHighlighter() {
  if (!highlighterPromise) {
    highlighterPromise = Promise.all([
      import('shiki/core'),
      import('shiki/engine/javascript'),
      import('shiki/langs/html.mjs'),
      import('shiki/themes/github-dark.mjs'),
      import('shiki/themes/github-light.mjs')
    ]).then(([core, engine, html, githubDark, githubLight]) =>
      core.createHighlighterCore({
        engine: engine.createJavaScriptRegexEngine(),
        langs: [html.default],
        themes: [githubDark.default, githubLight.default]
      })
    )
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
