import { useState, useEffect, lazy, Suspense } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import Loading from '../components/Loading'
import Navbar from '../components/Navbar'
import SmoothScroll from '../components/SmoothScroll'
import Cursor from '../components/Cursor'

const HomePage = lazy(() => import('../pages/HomePage'))
const JobDetailPage = lazy(() => import('../pages/JobDetailPage'))

export default function App() {
  const [loading, setLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => setLoading(false), 500)
          return 100
        }
        return prev + Math.random() * 15 + 5
      })
    }, 150)
    return () => clearInterval(interval)
  }, [])

  if (loading) {
    return <Loading progress={Math.min(progress, 100)} />
  }

  return (
    <HashRouter>
      <SmoothScroll>
        <div className="relative min-h-screen bg-dark-900 text-white">
          <Cursor />
          <Navbar />
          <Suspense fallback={
            <div className="h-screen flex items-center justify-center">
              <div className="w-8 h-8 border-2 border-neon-blue border-t-transparent rounded-full animate-spin" />
            </div>
          }>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/job/:id" element={<JobDetailPage />} />
            </Routes>
          </Suspense>
        </div>
      </SmoothScroll>
    </HashRouter>
  )
}
