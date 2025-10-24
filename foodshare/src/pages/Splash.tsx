import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Splash() {
  const navigate = useNavigate()
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true)
      setTimeout(() => navigate('/auth'), 800)
    }, 5000)
    return () => clearTimeout(timer)
  }, [navigate])

  return (
    <div className={`flex items-center justify-center h-screen bg-white text-center select-none ${fadeOut ? 'animate-fadeOut' : 'animate-fadeIn'}`}>
      <div>
        <h1 className="text-5xl md:text-7xl font-bold text-brandGreen tracking-wide">FOODSHARE</h1>
        <p className="mt-4 text-xl md:text-2xl text-brandOrange">Connect · Share · Sustain</p>
      </div>
    </div>
  )
}
