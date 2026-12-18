import { useEffect, useRef, useState } from 'react'

interface Turnstile {
  render(element: HTMLElement, options: Record<string, unknown>): string
  reset(id: string): void
  remove(id: string): void
}

let challenge: Promise<Turnstile> | undefined

function loadTurnstile() {
  const client = (window as Window & { turnstile?: Turnstile }).turnstile
  if (client) return Promise.resolve(client)
  if (!challenge) {
    challenge = new Promise<Turnstile>((resolve, reject) => {
      const script = document.createElement('script')
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
      script.async = true
      script.onload = () => {
        const api = (window as Window & { turnstile?: Turnstile }).turnstile
        if (api) resolve(api)
        else { script.remove(); reject(new Error('Verification unavailable')) }
      }
      script.onerror = () => { script.remove(); reject(new Error('Verification unavailable')) }
      document.head.append(script)
    }).catch((error) => { challenge = undefined; throw error })
  }
  return challenge
}

export function TurnstileWidget({ siteKey, onToken, resetKey }: {
  siteKey: string; onToken: (value: string) => void; resetKey: number
}) {
  const host = useRef<HTMLDivElement>(null)
  const widget = useRef<{ api: Turnstile; id: string } | null>(null)
  const [error, setError] = useState(false)
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    void loadTurnstile().then((api) => {
      if (!active || !host.current) return
      const id = api.render(host.current, {
        sitekey: siteKey,
        action: 'contact',
        size: window.matchMedia('(max-width: 460px)').matches ? 'compact' : 'normal',
        callback: (token: string) => { setError(false); onToken(token) },
        'expired-callback': () => { onToken(''); api.reset(id) },
        'error-callback': () => { onToken(''); setError(true) },
      })
      widget.current = { api, id }
    }).catch(() => { if (active) setError(true) })
    return () => {
      active = false
      if (widget.current) widget.current.api.remove(widget.current.id)
      widget.current = null
      onToken('')
    }
  }, [siteKey, onToken, attempt])

  useEffect(() => {
    if (resetKey && widget.current) widget.current.api.reset(widget.current.id)
  }, [resetKey])

  return <div className="verification">
    <div ref={host} />
    {error && <div role="alert"><p>Verification couldn’t load.</p><button className="text-link" type="button"
      onClick={() => { setError(false); setAttempt((value) => value + 1) }}>Reload verification</button></div>}
  </div>
}
