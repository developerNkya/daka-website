import { useEffect } from 'react'

export default function Admin() {
  useEffect(() => { window.location.replace('/workspace') }, [])
  return <main className="container section"><p>Opening your workspace…</p><a href="/workspace">Continue to sign in</a></main>
}
