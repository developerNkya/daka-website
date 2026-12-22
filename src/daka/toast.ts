import './toast.css'

export function showToast(message: string, kind: 'success' | 'error' = 'success') {
  const host = document.querySelector<HTMLDialogElement>('dialog[open]') ?? document.body
  host.querySelector('.daka-toast')?.remove()
  const toast = document.createElement('div')
  toast.className = `daka-toast daka-toast--${kind}`
  toast.setAttribute('role', kind === 'error' ? 'alert' : 'status')
  const text = document.createElement('span')
  text.textContent = message
  const close = document.createElement('button')
  close.type = 'button'
  close.setAttribute('aria-label', 'Dismiss notification')
  close.textContent = '×'
  close.addEventListener('click', () => toast.remove())
  toast.append(text, close)
  host.append(toast)
  window.setTimeout(() => toast.remove(), 6000)
}
