import type { ClientModule } from 'claude-code'

// altshot's eyes: drawn (empty, no room taken) above your prompt while this session's window is on screen, and only
// then: a session that isn't drawn runs no instance and says nothing. Once a second, and whenever the window's focus
// changes, it tells the hooks module whether the Claude window has the focus.
const Viewing: ClientModule<null, { on: true }> = (_props, surface) => {
  if (surface.state === undefined) {
    surface.setState({ on: true })
    surface.every(1000, () => surface.post({ focused: surface.isWindowFocused }))
  }
  surface.post({ focused: surface.isWindowFocused })
  return surface.elements.Box({ width: 0, height: 0 })
}

export default Viewing
