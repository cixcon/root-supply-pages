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
  el('message').textContent = 'One step left: send the approval to Root Supply. It expires in a few minutes.'
  el('open').href = 'rootsupply://quickbooks?' + handoff
  el('actions').hidden = false
  el('copy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(handoff)
      el('note').textContent = 'Copied. Paste it into Root Supply, and nowhere else.'
    } catch {
      el('note').textContent = "Couldn't copy. Use Open Root Supply instead."
    }
  })
}
