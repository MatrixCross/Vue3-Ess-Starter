export const ICONS_ASSETS = './src/assets/icons'

const svgReplaceReg = /^<svg\s/

export function normalizeSvgIcon(svg: string) {
  return svg.replace(svgReplaceReg, '<svg width="1em" height="1em" ')
}
