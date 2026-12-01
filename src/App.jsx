import React, { useEffect, useState } from 'react'
import './App.css'
import './LoveLetter.css'
import './BookCanvas.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import Layout from './layout/Layout'
import Home from './pages/Home'
import LoveLetter from './pages/LoveLetter'
import Test from './pages/Test'
import OpeningAnimation from './components/OpeningAnimation'

const router = createBrowserRouter(createRoutesFromElements(
  <Route>
    <Route path='/' element={<Layout />}>
      <Route index element={<Home />} />
      <Route path='love-Letter' element={<LoveLetter />} />
      <Route path='test' element={<Test />} />
    </Route>
  </Route>
))

const birthday = '2001-12-02'
const unlockKey = 'uma-birthday-unlocked'

const App = () => {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(unlockKey) === birthday)
  const [error, setError] = useState(false)

  const handleLogin = (event) => {
    event.preventDefault()
    const date = new FormData(event.currentTarget).get('birthDate')
    if (date !== birthday) {
      setError(true)
      return
    }

    sessionStorage.setItem(unlockKey, birthday)
    setUnlocked(true)
  }

  if (unlocked) return <BirthdaySurprise />

  return (
    <main className="birthday-login">
      <form className="birthday-login__form" onSubmit={handleLogin}>
        <h1>Happy Birthday Dear 🩷</h1>
        <label htmlFor="birthDate">Enter your date of birth to open your surprise</label>
        <input id="birthDate" name="birthDate" type="date" required
          aria-invalid={error} aria-describedby={error ? 'birthDate-error' : undefined}
          onChange={() => setError(false)} />
        {error && <p id="birthDate-error" role="alert">That date doesn’t match. Please try again.</p>}
        <button type="submit">Log in</button>
      </form>
    </main>
  )
}

const BirthdaySurprise = () => {
  // ------------------Cake loader 
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [animateOut, setAnimateOut] = useState(false); // New state for animation

  useEffect(() => {
    // Start animation timers immediately on mount to prevent waiting for external asset network loads
    const timer1 = setTimeout(() => setAnimateOut(true), 9400);
    const timer2 = setTimeout(() => setShowContent(true), 9600);
    const timer3 = setTimeout(() => setLoading(false), 10000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, []);

  return (
    <>
      {
        loading && <OpeningAnimation animateOut={animateOut}/>
      }
      {
        showContent && <RouterProvider router={router} />
      }
    </>
  )
}

export default App
