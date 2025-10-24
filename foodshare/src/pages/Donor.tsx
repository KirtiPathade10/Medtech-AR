import { useEffect, useState } from 'react'
import { addListing, readListings } from '../storage'
import type { FoodListing } from '../types'
import { useNavigate } from 'react-router-dom'

function Modal({ open, onClose, onSubmit }: { open: boolean, onClose: () => void, onSubmit: (l: Omit<FoodListing, 'id'>) => void }) {
  const [name, setName] = useState('')
  const [quantity, setQuantity] = useState('')
  const [pickupTime, setPickupTime] = useState('')
  const [locationText, setLocationText] = useState('')

  useEffect(() => {
    if (!open) {
      setName(''); setQuantity(''); setPickupTime(''); setLocationText('')
    }
  }, [open])

  if (!open) return null
  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">
        <h2 className="text-xl font-semibold mb-4">Post Food</h2>
        <div className="space-y-3">
          <input className="w-full border rounded-xl px-4 py-2" placeholder="Food Name" value={name} onChange={e=>setName(e.target.value)} />
          <input className="w-full border rounded-xl px-4 py-2" placeholder="Quantity" value={quantity} onChange={e=>setQuantity(e.target.value)} />
          <input className="w-full border rounded-xl px-4 py-2" placeholder="Pickup Time" value={pickupTime} onChange={e=>setPickupTime(e.target.value)} />
          <input className="w-full border rounded-xl px-4 py-2" placeholder="Location (text)" value={locationText} onChange={e=>setLocationText(e.target.value)} />
        </div>
        <div className="mt-6 flex gap-3 justify-end">
          <button className="px-4 py-2 rounded-xl bg-gray-100" onClick={onClose}>Cancel</button>
          <button
            className="px-4 py-2 rounded-xl bg-brandGreen text-white"
            onClick={() => {
              if (!name || !quantity || !pickupTime || !locationText) return
              onSubmit({ name, quantity, pickupTime, locationText })
              onClose()
            }}
          >
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Donor() {
  const [open, setOpen] = useState(false)
  const [listings, setListings] = useState<FoodListing[]>([])
  const navigate = useNavigate()

  useEffect(() => {
    setListings(readListings())
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <header className="p-4 shadow-sm flex items-center justify-between">
        <h1 className="text-2xl font-bold text-brandGreen">Welcome, Donor</h1>
        <button className="px-4 py-2 rounded-xl bg-brandGreen text-white" onClick={() => setOpen(true)}>Post Food</button>
      </header>

      <main className="p-4 max-w-3xl mx-auto">
        <h2 className="text-lg font-semibold mb-2">Your Listings</h2>
        {listings.length === 0 ? (
          <p className="text-gray-600">No listings yet. Click "Post Food" to add one.</p>
        ) : (
          <ul className="space-y-2">
            {listings.map(l => (
              <li key={l.id} className="border rounded-xl p-4">
                <div className="font-semibold">{l.name}</div>
                <div className="text-sm text-gray-700">Qty: {l.quantity} • Pickup: {l.pickupTime}</div>
                <div className="text-sm text-gray-500">Location: {l.locationText}</div>
              </li>
            ))}
          </ul>
        )}
        <div className="mt-6">
          <button className="text-brandOrange underline" onClick={()=>navigate('/receiver')}>Preview receiver map →</button>
        </div>
      </main>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(l) => {
          const withId: FoodListing = { id: crypto.randomUUID(), ...l }
          addListing(withId)
          setListings(readListings())
        }}
      />
    </div>
  )
}
