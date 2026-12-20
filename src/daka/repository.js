// Local preview storage. Replace this boundary with API calls when the backend is added.
const listingKey = 'daka-local-listings-v3'
const enquiryKey = 'daka-enquiries-v1'

function read(key) {
  try {
    const records = JSON.parse(localStorage.getItem(key) || '[]')
    return Array.isArray(records) ? records.filter(record => record && typeof record.id === 'string') : []
  } catch {
    return []
  }
}

function save(key, records) {
  localStorage.setItem(key, JSON.stringify(records))
  return records
}

function update(key, id, changes) {
  return save(key, read(key).map(record => record.id === id ? { ...record, ...changes } : record))
}

export const previewRepository = {
  listings: () => read(listingKey),
  saveListing: listing => save(listingKey, [listing, ...read(listingKey).filter(record => record.id !== listing.id)]),
  removeListing: id => save(listingKey, read(listingKey).filter(record => record.id !== id)),
  setListingStatus: (id, status) => update(listingKey, id, { status }),
  enquiries: () => read(enquiryKey),
  saveEnquiry: enquiry => save(enquiryKey, [enquiry, ...read(enquiryKey).filter(record => record.id !== enquiry.id)]),
  setEnquiryStatus: (id, status) => update(enquiryKey, id, { status }),
}
