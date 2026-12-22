// QuickBooks sends the admin here after they approve. The page hands the
// one-time approval to the app on this Mac. Nothing is sent or stored.
const query = new URLSearchParams(location.search)
const [code, state, realmId, error] = ['code', 'state', 'realmId', 'error'].map((k) => query.get(k))
// Take the one-time code out of the address bar and the history.
history.replaceState(null, '', location.pathname)
const el = (id) => document.getElementById(id)
if (error) {
  el('title').textContent = 'QuickBooks was not connected'
  el('message').textContent = 'The connection was cancelled or refused. Go back to Root Supply to try again.'
} else if (code && state && realmId) {
  const handoff = new URLSearchParams({ code, state, realmId }).toString()
  el('title').textContent = 'QuickBooks approved the connection'
  el('message').textContent = 'Root Supply opens by itself. If your browser asks, let it open. You can close this page after.'
  el('open').href = 'rootsupply://quickbooks?' + handoff
  el('actions').hidden = false
  el('note').textContent = 'Nothing happened? Click Open Root Supply. If that does nothing, copy the code and paste it into Root Supply.'
  el('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(handoff)
      el('note').textContent = 'Copied. Paste it into Root Supply, and nowhere else.'
    } catch {
      el('note').textContent = "Couldn't copy. Use Open Root Supply instead."
    }
  })
  // Straight back to the app; the button stays in case the browser blocks it.
  location.href = el('open').href
}
