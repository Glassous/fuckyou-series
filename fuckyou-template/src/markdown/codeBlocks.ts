async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(area)
      return ok
    } catch {
      return false
    }
  }
}

/**
 * Optional enhancement: wrap every highlighted code block with a copy button.
 * Idempotent, so it can be called after each content render.
 */
export function enhanceCodeBlocks(root: HTMLElement | null | undefined) {
  if (!root) return
  root.querySelectorAll<HTMLPreElement>('pre.hljs').forEach((pre) => {
    if (pre.parentElement?.classList.contains('code-block')) return
    const wrapper = document.createElement('div')
    wrapper.className = 'code-block'
    pre.parentNode?.insertBefore(wrapper, pre)
    wrapper.appendChild(pre)

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'code-copy'
    button.textContent = '复制代码'
    button.setAttribute('aria-label', '复制代码')
    button.addEventListener('click', () => {
      const code = wrapper.querySelector('code')?.textContent ?? ''
      void copyText(code).then((ok) => {
        button.textContent = ok ? '已复制' : '复制失败'
        button.classList.toggle('is-done', ok)
        window.setTimeout(() => {
          button.textContent = '复制代码'
          button.classList.remove('is-done')
        }, 1500)
      })
    })
    wrapper.appendChild(button)
  })
}
