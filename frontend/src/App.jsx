import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { initializeAuth } from './store/slices/authSlice'
import HomePage from './pages/HomePage'
import CitiesPage from './pages/CitiesPage'
import GazaPage from './pages/GazaPage'
import CulturesPage from './pages/CulturesPage'
import OliveGrovesPage from './pages/OliveGrovesPage'
import AboutUsPage from './pages/AboutUsPage'
import BlogsPage from './pages/BlogsPage'
import BlogDetailPage from './pages/BlogDetailPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import Header from './components/Header'
import Footer from './components/Footer'
import PrivateRoute from './components/PrivateRoute'

function App() {
  const dispatch = useDispatch()

  useEffect(() => {
    // Initialize authentication state on app start
    dispatch(initializeAuth())
  }, [dispatch])

  return (
    <Router
      future={{
        v7_startTransition: true,
        v7_relativeSplatPath: true,
      }}
    >
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cities" element={<CitiesPage />} />
            <Route path="/gaza" element={<GazaPage />} />
            <Route path="/cultures" element={<CulturesPage />} />
            <Route path="/olive-groves" element={<OliveGrovesPage />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/blogs" element={<BlogsPage />} />
            <Route path="/blogs/:id" element={<BlogDetailPage />} />
            <Route path="/blogs/category/:category" element={<BlogsPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/profile" element={
              <PrivateRoute>
                <ProfilePage />
              </PrivateRoute>
            } />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App