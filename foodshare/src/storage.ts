import type { FoodListing } from './types'

export const STORAGE_KEYS = {
  user: 'fs_user',
  role: 'fs_role',
  listings: 'fs_listings',
}

export function readListings(): FoodListing[] {
  const raw = localStorage.getItem(STORAGE_KEYS.listings)
  if (!raw) return []
  try {
    return JSON.parse(raw)
  } catch {
    return []
  }
}

export function writeListings(listings: FoodListing[]) {
  localStorage.setItem(STORAGE_KEYS.listings, JSON.stringify(listings))
}

export function addListing(listing: FoodListing) {
  const listings = readListings()
  listings.push(listing)
  writeListings(listings)
}
