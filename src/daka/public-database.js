import { showToast } from './toast'

const csrf = () => document.querySelector('meta[name="csrf-token"]')?.content ?? ''
export const databaseEnabled = () => Boolean(document.querySelector('meta[name="daka-workspace"]'))

export function databaseEnquiry(dialogue, subject = 'General enquiry', listingId = '', { consent = false, message = '' } = {}) {
  const privacyField = consent
    ? '<label class="enquiry-consent"><input type="checkbox" required><span>I agree to the <a href="/privacy" target="_blank" rel="noopener">privacy policy</a> (opens in a new tab).</span></label>'
    : ''
  dialogue.innerHTML = '<div class="dialog-header"><h2 id="enquiry-title">Send an enquiry</h2><button type="button" class="close-dialog" aria-label="Close">×</button></div><div class="dialog-body"><form id="database-enquiry">' +
    [['name','Name','text',100,'e.g. Amina Mwakasanga'],['email','Email','email',254,'e.g. amina@example.com'],['phone','Phone (optional)','tel',30,'e.g. +255 700 000 000']].map(([name,label,type,max,placeholder]) => '<div class="field"><label for="enquiry-'+name+'">'+label+'</label><input id="enquiry-'+name+'" name="'+name+'" type="'+type+'" maxlength="'+max+'" placeholder="'+placeholder+'" '+(name==='phone'?'':'required')+'></div>').join('') +
    '<div class="field"><label for="enquiry-subject">Subject</label><select id="enquiry-subject" name="subject" required><option value="">Select a subject</option></select></div>' +
    '<div class="field"><label for="enquiry-message">Message</label><textarea id="enquiry-message" name="message" required maxlength="4000" placeholder="Briefly describe what you need and where you are based."></textarea></div>' + privacyField +
    '<div hidden><label>Website<input name="website" tabindex="-1" autocomplete="off"></label></div><button type="submit" class="btn btn-primary">Send enquiry</button><p id="enquiry-feedback" role="status"></p></form></div>'
  dialogue.querySelector('[name="message"]').value = message
  const subjectSelect = dialogue.querySelector('[name="subject"]')
  const subjects = [consent ? 'General Enquiries' : 'General enquiry', 'Business Partnerships', 'Financial Hub', 'Careers', 'Technology Solutions', 'Procurement & Supply Chains', 'International Trade', 'Bond Opportunities', 'Marketplace Listing']
  if (subject && !subjects.includes(subject)) subjects.push(subject)
  for (const choice of subjects) subjectSelect.add(new Option(choice, choice))
  subjectSelect.value = subject || ''
  dialogue.querySelector('.close-dialog').onclick = () => dialogue.close()
  dialogue.querySelector('form').onsubmit = async event => {
    event.preventDefault()
    const form = event.currentTarget
    const button = form.querySelector('button')
    const feedback = form.querySelector('#enquiry-feedback')
    const data = new FormData(form)
    if (listingId) data.set('listing_id', listingId)
    button.disabled = true
    try {
      const response = await fetch('/api/enquiries', { method: 'POST', body: data, headers: { Accept: 'application/json', 'X-CSRF-TOKEN': csrf() } })
      const result = await response.json()
      if (!response.ok) throw Error(Object.values(result.errors ?? {}).flat().join(' ') || result.message || 'Could not send. Please try again.')
      feedback.textContent = result.message
      showToast(result.message || 'Enquiry sent successfully.')
      form.querySelectorAll('input,select,textarea').forEach(field => { field.disabled = true })
    } catch (failure) {
      feedback.textContent = failure.message || 'Connection unavailable. Please try again.'
      showToast(feedback.textContent, 'error')
      button.disabled = false
    }
  }
  dialogue.showModal()
}

let request
export async function databaseListings({ query, area, category, type, page = 1, render, onRecords }) {
  request?.abort()
  request = new AbortController()
  const grid = document.getElementById('local-grid')
  const count = document.getElementById('local-count')
  if (!grid || !count) return
  grid.setAttribute('aria-busy', 'true')
  try {
    const parameters = new URLSearchParams({ query, area, category, type, page: String(page) })
    const response = await fetch('/api/listings?' + parameters, { signal: request.signal, headers: { Accept: 'application/json' } })
    if (!response.ok) throw Error('Could not load listings.')
    const result = await response.json()
    if (!document.contains(grid)) return
    const records = result.data.map(item => ({
      id: String(item.id), title: item.title, desc: item.description, area: item.location,
      type: item.type, category: item.category, price: item.price, photo: item.image_path ? '/'+item.image_path : '', published: true,
    }))
    onRecords(records)
    count.textContent = result.total + ' listings found'
    grid.innerHTML = records.length ? records.map(render).join('') : '<div class="local-empty"><h3>No listings found.</h3><p>Try another filter or sign in to submit a listing.</p></div>'
    const navigation = document.createElement('div')
    navigation.className = 'dialog-buttons'
    navigation.style.gridColumn = '1 / -1'
    for (const [label, target, disabled] of [['Previous', result.current_page - 1, result.current_page <= 1], ['Next', result.current_page + 1, result.current_page >= result.last_page]]) {
      const button = document.createElement('button')
      button.type = 'button'
      button.className = 'btn btn-outline'
      button.textContent = label
      button.disabled = disabled
      button.onclick = () => databaseListings({ query, area, category, type, page: target, render, onRecords })
      navigation.append(button)
    }
    if (result.last_page > 1) grid.append(navigation)
  } catch (failure) {
    if (failure.name !== 'AbortError' && document.contains(grid)) {
      count.textContent = 'Listings unavailable'
      grid.innerHTML = '<p role="alert">Could not load listings. Please retry the search.</p>'
    }
  } finally {
    grid.removeAttribute('aria-busy')
  }
}

export async function databaseCareers(container) {
  container.textContent = 'Loading vacancies…'
  try {
    const response = await fetch('/api/careers', { headers: { Accept: 'application/json' } })
    if (!response.ok) throw Error('Careers could not be loaded.')
    const records = await response.json()
    if (!document.contains(container)) return
    container.replaceChildren()
    if (!records.length) {
      container.textContent = 'There are no open vacancies at the moment. Please check back later.'
    }
    for (const career of records) {
      const article = document.createElement('article')
      article.className = 'solution-card'
      const title = document.createElement('h3')
      title.textContent = career.title
      const meta = document.createElement('p')
      meta.textContent = [career.department, career.location, career.employment_type].join(' · ')
      const description = document.createElement('p')
      description.textContent = career.short_description
      const link = document.createElement('a')
      link.className = 'btn btn-outline'
      link.href = '/careers/'+encodeURIComponent(career.slug)
      link.textContent = 'View vacancy'
      article.append(title, meta, description, link)
      container.append(article)
    }
  } catch {
    if (!document.contains(container)) return
    container.textContent = 'Vacancies could not be loaded. '
    const retry = document.createElement('button')
    retry.className = 'btn btn-outline'
    retry.textContent = 'Try again'
    retry.onclick = () => databaseCareers(container)
    container.append(retry)
  }
}
