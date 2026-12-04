import {buildLegacyTheme, type LayoutProps, type StudioTheme} from 'sanity'

/**
 * Club Elite (Design styles — 2026-11-26, option 3) applied to Sanity Studio.
 * Colours are the LFA brand tokens; see "Design styles CMS — 2026-11-26" in Figma.
 */
const brand = {
  navy: '#062b83', // nav bar, selected tabs
  primary: '#24429c', // links, selected items, help text
  ink: '#231f20', // body text, text on yellow
  paper: '#f8fcf9', // page background
  yellow: '#ffd109', // Publish and other primary actions
  sky: '#c6dcf3', // borders, muted text on navy
}

const legacy = buildLegacyTheme({
  '--font-family-base':
    '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  '--black': brand.ink,
  '--white': brand.paper,
  '--gray-base': brand.ink,
  '--gray': brand.primary,
  '--component-bg': brand.paper,
  '--component-text-color': brand.ink,
  '--brand-primary': brand.primary,
  '--focus-color': brand.yellow,
  '--default-button-color': brand.primary,
  // Publish uses the "positive" tone; Club Elite makes the main action yellow.
  '--default-button-primary-color': brand.primary,
  '--default-button-success-color': brand.yellow,
  '--default-button-warning-color': brand.yellow,
  '--default-button-danger-color': '#c8102e',
  '--state-info-color': brand.primary,
  '--state-success-color': brand.yellow,
  '--state-warning-color': brand.yellow,
  '--state-danger-color': '#c8102e',
  '--main-navigation-color': brand.navy,
  '--main-navigation-color--inverted': brand.paper,
})

export const theme: StudioTheme = legacy

/**
 * Club Elite uses square corners everywhere. The Studio ignores radius settings
 * on a custom theme, so square them off with CSS. Avatars, switches and
 * spinners keep their round shape.
 */
const squareCorners = `
  [data-ui]:not([data-ui='Avatar']):not([data-ui='Switch']):not([data-ui='Spinner']),
  [data-ui] *:not([data-ui='Avatar'] *):not([data-ui='Switch'] *):not([data-ui='Spinner'] *) {
    border-radius: 0 !important;
  }
`

export function StudioLayout(props: LayoutProps) {
  return (
    <>
      <style>{squareCorners}</style>
      {props.renderDefault(props)}
    </>
  )
}

/** The crest in the nav bar (served from studio/static). */
export function CrestIcon() {
  return <img src="/static/crest.svg" alt="" width="100%" height="100%" style={{display: 'block'}} />
}
