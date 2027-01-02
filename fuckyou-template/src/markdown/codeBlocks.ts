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

const LANG_LABELS: Record<string, string> = {
  java: 'Java',
  python: 'Python',
  py: 'Python',
  javascript: 'JavaScript',
  js: 'JavaScript',
  typescript: 'TypeScript',
  ts: 'TypeScript',
  cpp: 'C++',
  c: 'C',
  sql: 'SQL',
  bash: 'Bash',
  sh: 'Shell',
  xml: 'XML',
  html: 'HTML',
  css: 'CSS',
  json: 'JSON',
  text: 'Text',
  txt: 'Text',
}

const JAVA_ICON =
  '<img src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAPS0lEQVR42uWae3Bc5XnGf+93zllpJVm2JN9rbOwaQiTtSr6koVAqy9xSmE4ozapJk5Rm0ngmTZgABkKZTFei0xKICUOBJqGZNG2SP6olHZpkMjEGSxougdQOlm1ZkBAutmvLEtZ1Je2ePed7+8fu2hIWYIOlcvlmdjSzq/3O996e53nfb+FduBQMIHPxLPNuND5FQvpjsU8evuAjNYW35QPjAJqaTAup0ML6iJe5FkATCfOBcUBn8WAqYyCfAEilUh+cEjhZCxqo6mqAFgh1lsrgXeeATYsXK4AaakWksqOpyeWDsopR1gROf3380EAs3q1g9AMDggWwO97buHlhxFuhqk8J2M6mJud97wAF6ezvF4CA8O+tKgg/BRgolMX7eu3asMED6IvFbgjXrdf+WGzPwQsvjBbSX97ftV8w/khd/M9H4o3ZycZ1eixel9cAJJz3r+EgUyL/8aF4QyZoXKdH62MPA7SD83oAVBB9P2REEowmkwZgoL7h00OxuD/R0KgDsfgro42Ni5J59DcnjE4kHH2/lEI7nEjr47GGtqF4gx2NN+jxWHzoSCy2odgTKMjrdcDReHz1qx9at3wqbb6TNeciQxMJR1KpcH9tbfUyx/12iZFEoArIcGDl6uU9e3ZrU5PL4i6VFJaurkDBjMcbPzOu9mLHst+PBD88W9kwpynVAW4zBIc/HF9X7vKDiDF1AWCt9mexH1+6b98zv1m7tuT8F1/MAvyuvn7JIuNuMeinVMzLWQ3vWLh377Nn80zuHAKeIxAcq4tf6xn5dxEqFAjUdqeD3KdX9fb2FI3vaGpy6wcHt7hivm6EeZmQ6xfuf+6BYmkI2PeUECoYHx6tr/9y1JEfh2iZJ4Jv7Y7xINi8qre3R2trI+e/+GL2aF3dpvWDQ50LIyUPqvLqcT9bv3B/9wOaTJqzbfyc1TxAX339TemGRh2oj/mZxnX6Wjz+wyLA7a+tjRSo8MahWNzX9Ru0rz72H3vi8XIAfa82REURcyQe/6uJhnX6WiyeHW9o1P54/EcU+LxoXF8sdnu6oVEzDeu0ry5239TseW8aX+D4Yw0NjSPxhvHjsXhuLJ8BzxQprmj8kVjsunRDo443NGpfLPaL4vd1DkpUZrHujYD2xWIPVznutSNhGLiQywbykWW93T3a1ORKV1dwrLZ2qTjugYjIAqs6mRU+umzv3v1F3JhtB5hZMl4EbF99/WKQK0aCwFY6juurppb1dvdoIuEUR184znXzHKfKiEhO+WXBeDMXxs8mCwiAq1rtQYUVIVBVccyPim3vpq6ukDwQNIeqagARRue6VGfFAa0nVIY7GqqOl4iYtLVptfZFAd3U1WUF8h2/SKVVFV8VRdcdzSO/6nv5XqC1YEBNd/dR4LmoMaBqZygTRXXEFdGctbly45wr1l4joMziKHzWHSCgkDAC1gr/4lulzJgKF2eNgpBICIUxlyK/dkRERDRQVVfMHYcvuKBGUimbnAMWmLUHCCmrIIcjkYcnwnDXPNd1AhtuzjsH6OqyABLmvj8WhBMO4matDSsdZ43nRe4DtG4OymA2PayAbNy9O5fD/s1wEEyWOuYLffX1S0ilbGuBKhf39v42QB+e5xgDMByGQaUxnx6Ixf6yBcKiknxPDkUFrIJzTk9Pd9Zy43zPW6jwVQHd1NRkimA36ZivDIdhb5njuKqqAahVvvbyqlWlpFKW9/JYXApRXLq/+zv9mewdS72SG/tjsUuau7oCSBhAVnd3D/tqPx+oDY2IM2ktwNrSsrLfl1lmhDlBWkmlQk0knCU9+5IjQfADkEcOXnhhFFIKaEdTk7ti//5fZq29Z57jGAuIiPWMsXMQoFnfX0+MrxIJI6lU2F8ffwTBX7xvb8sUva998fi5ntJdakzFhLUvZMrL1p/zzDOZE8B5Csqo0JIy1C7K23FgQEklbL7P+n+ZdKqhXR3a1XkjiVxskvrr4w/0NTRcM7VlHq69sLovFn/VrluvR+PxT07tKM/4HHOWAUk11CG0SHjK3rf9bAHZ6gz3XjR5igDKzwiuGcrlHr/ghRfSAvpaLLai0nEPDQbBt5bu3/e37eC0vFlPcMvjH8JqDNEPgzOOmP/hlf6nSbWEJJOGtjY7ew5IJg20QpucfMgtHRsxcjFheA4wjrAbV5/lzsv6mZLGU51QjH5rKqVfjsXudTDlVfu6vwBJgTYVNP+fra3CgTqhNqG0ieWLT1RRlr0SkQjoalT+mrLKc8mkn8P3v8h9Vz57Ok545xnw1ccbwLka5S9QqjHmZ/h+OxH9NXddPlIwWaapA/IGJYG2gnh+4ScXfihqc+tXdu/50YYt3/IAdi87Er6BAZLnhim1nuxwGbffpbz6OiaGR9HwErZduo8kMi1I79wBBWNu3VkL7q2ofoLyqjImjndw9+bNb9ePEcCfiprTnLxjPqUVq0iPXQDu76iQbtqaA5JqOJASqtYYHtqY48ano5jJbiqqz2P8+A/Ydtl1tLcbWlrCs++Am3fupXplPaPHQC0EuX2IfB/VPVhzEBMZJfB9Foz5LF+eYzdQ1284XBlhPKeUZCO4FaU4WoqG5Ygpi/iZlb6YJYisAF0NsgRkGcJSjPcSgf/PuPa/+Pplo9OiX8yAtuaArTu+TUXNFtJDL0MQ554rx/NnnpkZ3uawURTd/ilGjnwW5RLC3FpKymJ40XuwIYQ++Blwrc94eYbfjmSpRDlU4qCZKGWiqFuKBA7igVsKGuKXepDLgLXHEF5BeQXDT8H+ipeO7iLVkgfTu2Y40oGBgoGmBFUBLGNZnX0WANj61GLczDJ8uwzXLCfUpQhViKkENahEkLAMFR9jxrEWhGGQMayO4mgfynG8ssPk/GHKFw3SVu+f8pxEu0NqpnRWIYmQfjQK5jnKq89jYvgRtl36ZwUgVN5IS7wjFngDvj8rK9HusGWXx5bveCTanWlAespZ2iMA3PToV/jar5RbOy23dGw8sc8sZ0AekVtShlRLyI2/WItxN+LpDkrccQYnleq0cnTNyQgse0mgFjgwfaeja5QNwJExpa05eF3k7YxR3LLL46GNOW7YfjElZb/AjVQwOfxlvnnlgyTVvBkDnN1sQIWtj32C2385ws2Pfe8sdNPCrR0r+NKOmrdUezfvuIzbngz4u6fG2froZ08n8mcxAwoIe+PTUZyJI5RVL2D8+DGQ/wbTjWsOEWSPELoZsJNEXJ8gK7glSmgd1JYgzEfcGgiXonoeTmQ1NrcKZT1uZJAgaMMLf8ydlw1OQ/9Eu8PKmjYi0duAn5EdvY1vfuz5M4n8WbhyEoWk4d6LJtm68way6X8iOn85JRVbCLIQBiAuSBZUJrA2g/EgDEHERSSKW+rheOA44ETAOPnvZUYh5y/FyOcITR/CT0m0O1StMcwf/iOs3IqIJfCb+camJ044pU3C06/fs722bl+MiVyJ42wg528EViEsAMpxIoJxQEy+nG0IgQ8wDkyiOgQcROQVoBurz+PYHr5xxZETpdbWqtz02MUgF+C6T3H3pt6TZQino/9nzwEz0dTW7eWEZgkONWCiiInkM89a1PgY0pAbIfSGODQwNDPNFVrfYvpP1fhFNZhqCd8egs9GS9xW+C1TUZ2dCZ4kOx1YZGDAAAF02hl5PNHuUNujZxrxWXZAARCTu8rITl5PEGxnW/OeaWxx9E+no/OyMaV1U3iKtJ1qaHvCvuHn75qJkBaEyu1PLCQX7KC8qoH04H9i5F8RcwST62ewapSHNuZmpNGhSxbhOYsQuxyRjViJEJl8kDuvGnh3jsSK46ipK9US8tUnVmL95/GiUbQAdGFuAtVBRMaANOgYiiIIyDxUy4AahBrcUg8RcDzIjI2g0o6j93H35gMnWefsLfeMU7wdQ0+rImI5ZVqjwl1ykK3b/4DAvxfkj/FKIriRMpAytCDmVGceHRbHJEYgM5YDGQHrEBbqX98iZKqS//z0nXT6GfB6QLvlyeWQbQRnBdbPgbOTey59dZoIue2JDVh7BTb8Q4RVWF0CLMRxHJD8020I1qaBYYT/BXkRY3YRBk9Rcdnu05ayU1li1kpg6/ZynNJPIvJ5hCx+7nlc73HUf4mMf4j7C/U6lQmmgtnvzVuM41WhbglOIIWoBgSappQRvn758TMEQSGpAhjaJOCWx5pxdG9+nzeeAZyJA04OaG7e+SWMuxXXW00u+w9kJrZx/1WjM7DAyWRNqlCH0IOeViSnjrkPDGje8MJurQgHUkLtIqFuQOlJTN/zSztqiJodiNnCN5p3kUy6tLUF7wwDkkmBTQ5p+29EKz9DNg25zCjqP0n1s+mZZfFUgOwUHvuNsOx8Zcsu52QXWFiDB/MBqF6pcABaOwsg0WlJteqJqMu0aeJUzeGS3nkRJdGPgl5NdvJ7bGvedSb6Q96C0+H6n0coieymrKoOf7LwDQP+RC/QiZVn8MxvyIWHGF/QPyPNvZO1ZZdHdKwc11+BRFZg7XkYOR9sPcgSjDuMcR4nl/0u91z66sly3bmBCnmBtub02y+BIrDc1LEQh88BTaitA52PW1pFeVUe0f2J/CsMR0D7gEOIDOe1vYwBY6AWkQnQABVBVMFEUFuK4mFkHlCBUoFQDVqNSg3CIpDyfCloGtUxxDwH+gzITrY1Pz2t1m/uWIrQig37OTjY9lZq8cx1QHJ/hLHDSxBnKY45h0DPwbAGOBdkOVANLACdh/E8IlFwI/nBKVOuOotHFoEwB0EWctkAIY3KIPAacBTRl1C7DzWHcf1e7r7q8Clnum1vFbmBZhznWhz3Y+QyPyfrf4H7/8R/K+0gp00xrZ1OQZefHi1d11HKMjdKOBmFSDniu4SRCrAGCQ3i5rDhBBHHkrM5MONkoxNUT068af0mkwY2LSYdfgRxNoJtRmQDYspQ+yRi7uDuTTtmUwkKyWThlqZwKTmSWYRxNyPGYBjBBscw7jA5f5QSd4K7Lh89raFksj3CaGUFxpuHePORcCU2WI6YVYg5Fw3XgKwBWVwgmmFEutBwByXeT/jHpkNvPjydrV6gXR2efbQGdddiWEse6hciTiU2iICUIAiqpUAJSC4vg9VDiQAGoQSkJM9MGs3/lfE8ZjCUnyKbl1H2IPo8njnInc3Pn5qpb34TNAsTIShcjPYXXk9Pz5aOcoaCakq1HGs8jFOGhh6WCkQVKfwGQCTEhqPgTuIFPtadQIIxSt0sbc2ZN51B1C4S6LQFeX5GavD/AHbbIqVHtgCDAAAAAElFTkSuQmCC" alt="" aria-hidden="true" class="code-lang-img code-lang-img-java" />'

const GENERIC_CODE_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="code-lang-svg">' +
  '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>'

const COPY_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>'

const CHECK_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>'

const WRAP_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M3 12h15a3 3 0 0 1 0 6h-4"/><polyline points="16 16 14 18 16 20"/><path d="M3 18h7"/></svg>'

const CHEVRON_ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>'

function detectLang(pre: HTMLPreElement, codeEl: HTMLElement | null): string {
  const fromAttr = pre.dataset.lang?.trim().toLowerCase()
  if (fromAttr) return fromAttr
  const cls = codeEl?.className ?? ''
  const match = /\blanguage-([a-z0-9_+-]+)\b/i.exec(cls)
  return match?.[1]?.toLowerCase() ?? ''
}

function detectFilename(pre: HTMLPreElement, codeText: string, lang: string): string {
  const explicit = pre.dataset.title?.trim()
  if (explicit) return explicit
  if (lang === 'java') {
    const headerMatch = /文件名称\s*[：:]\s*([A-Za-z0-9_.-]+\.java)/.exec(codeText)
    if (headerMatch?.[1]) return headerMatch[1]
    const typeMatch = /\bpublic\s+(?:abstract\s+|final\s+)?(?:class|interface|enum)\s+([A-Za-z_][A-Za-z0-9_]*)/.exec(
      codeText,
    )
    if (typeMatch?.[1]) return `${typeMatch[1]}.java`
  }
  return ''
}

/**
 * Enhance every highlighted code block with a top header bar showing the
 * language icon (including official Java icon), language badge, optional
 * filename, copy button, wrap toggle, and collapse/expand toggle.
 * Idempotent, so it can be called after each content render.
 */
export function enhanceCodeBlocks(root: HTMLElement | null | undefined) {
  if (!root) return
  root.querySelectorAll<HTMLPreElement>('pre.hljs').forEach((pre) => {
    if (pre.parentElement?.classList.contains('code-block')) return

    const codeEl = pre.querySelector('code')
    const rawCode = codeEl?.textContent ?? ''
    const lang = detectLang(pre, codeEl)
    const isJava = lang === 'java'
    const label = LANG_LABELS[lang] ?? (lang ? lang.toUpperCase() : 'Code')
    const filename = detectFilename(pre, rawCode, lang)

    const wrapper = document.createElement('div')
    wrapper.className = isJava ? 'code-block is-java' : 'code-block'
    if (lang) wrapper.dataset.lang = lang

    const header = document.createElement('div')
    header.className = 'code-header'

    const meta = document.createElement('div')
    meta.className = 'code-meta'

    const icon = document.createElement('span')
    icon.className = isJava ? 'code-lang-icon is-java' : 'code-lang-icon'
    icon.innerHTML = isJava ? JAVA_ICON : GENERIC_CODE_ICON
    meta.appendChild(icon)

    const badge = document.createElement('span')
    badge.className = isJava ? 'code-lang-badge is-java' : 'code-lang-badge'
    badge.textContent = label
    meta.appendChild(badge)

    if (filename) {
      const fileTag = document.createElement('span')
      fileTag.className = 'code-filename'
      fileTag.textContent = filename
      meta.appendChild(fileTag)
    }

    const actions = document.createElement('div')
    actions.className = 'code-actions'

    const wrapBtn = document.createElement('button')
    wrapBtn.type = 'button'
    wrapBtn.className = 'code-action-btn code-wrap'
    wrapBtn.innerHTML = `${WRAP_ICON}<span>换行</span>`
    wrapBtn.setAttribute('aria-label', '切换自动换行')
    wrapBtn.setAttribute('aria-pressed', 'false')
    wrapBtn.addEventListener('click', () => {
      const wrapped = wrapper.classList.toggle('is-wrap')
      wrapBtn.classList.toggle('is-active', wrapped)
      wrapBtn.setAttribute('aria-pressed', wrapped ? 'true' : 'false')
    })
    actions.appendChild(wrapBtn)

    const collapseBtn = document.createElement('button')
    collapseBtn.type = 'button'
    collapseBtn.className = 'code-action-btn code-collapse'
    collapseBtn.innerHTML = `${CHEVRON_ICON}<span>收起</span>`
    collapseBtn.setAttribute('aria-label', '折叠或展开代码')
    collapseBtn.setAttribute('aria-expanded', 'true')
    collapseBtn.addEventListener('click', () => {
      const collapsed = wrapper.classList.toggle('is-collapsed')
      collapseBtn.setAttribute('aria-expanded', collapsed ? 'false' : 'true')
      const span = collapseBtn.querySelector('span')
      if (span) span.textContent = collapsed ? '展开' : '收起'
    })
    actions.appendChild(collapseBtn)

    const copyBtn = document.createElement('button')
    copyBtn.type = 'button'
    copyBtn.className = 'code-action-btn code-copy'
    copyBtn.innerHTML = `${COPY_ICON}<span>复制代码</span>`
    copyBtn.setAttribute('aria-label', '复制代码')
    copyBtn.addEventListener('click', () => {
      const code = wrapper.querySelector('code')?.textContent ?? ''
      void copyText(code).then((ok) => {
        copyBtn.innerHTML = ok ? `${CHECK_ICON}<span>已复制</span>` : `${COPY_ICON}<span>复制失败</span>`
        copyBtn.classList.toggle('is-done', ok)
        window.setTimeout(() => {
          copyBtn.innerHTML = `${COPY_ICON}<span>复制代码</span>`
          copyBtn.classList.remove('is-done')
        }, 1500)
      })
    })
    actions.appendChild(copyBtn)

    header.appendChild(meta)
    header.appendChild(actions)

    pre.parentNode?.insertBefore(wrapper, pre)
    wrapper.appendChild(header)
    wrapper.appendChild(pre)
  })
}
