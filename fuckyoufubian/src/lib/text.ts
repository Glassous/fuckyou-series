/**
 * 关键词里混着作者写的算式（a_{-1}、u_x、e^{iθ}、(1+i)^2026）。
 * 不把它们当普通文字印出来，交给 KaTeX 排；纯中文词原样返回。
 */
export function mathify(token: string): string {
  if (!/[\\^_{}]/.test(token)) return token
  return `$${token.replace(/\^(\d+)/g, '^{$1}')}$`
}

export function keywordLine(keywords: string[], count = 3): string {
  return keywords.slice(0, count).map(mathify).join(' · ')
}
