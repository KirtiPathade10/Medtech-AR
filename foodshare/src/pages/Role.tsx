import { useNavigate } from 'react-router-dom'

export default function Role() {
  const navigate = useNavigate()

  const selectRole = (role: 'donor' | 'receiver') => {
    localStorage.setItem('fs_role', role)
    navigate(role === 'donor' ? '/donor' : '/receiver')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-md text-center">
        <h1 className="text-3xl font-bold text-brandGreen">Select your role</h1>
        <div className="mt-8 grid grid-cols-1 gap-4">
          <button
            onClick={() => selectRole('donor')}
            className="w-full py-4 rounded-2xl border-2 border-brandGreen text-brandGreen font-semibold hover:bg-brandGreen hover:text-white transition"
          >
            🍱 Donor
          </button>
          <button
            onClick={() => selectRole('receiver')}
            className="w-full py-4 rounded-2xl border-2 border-brandOrange text-brandOrange font-semibold hover:bg-brandOrange hover:text-white transition"
          >
            🤝 Receiver
          </button>
        </div>
      </div>
    </div>
  )
}
