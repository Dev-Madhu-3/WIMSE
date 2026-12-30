import { HelmetProvider } from 'react-helmet-async'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { lazy, Suspense, useEffect, useState } from 'react'
import { SpeedInsights } from '@vercel/speed-insights/react'
import { Analytics } from '@vercel/analytics/react'
import { AnimatePresence } from 'framer-motion'
import AppContext from './AppContext.js'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import SocialPopup from './components/SocialPopup.jsx'

const Home = lazy(() => import('./pages/Home.jsx'))
const CoursesRoute = lazy(() => import('./pages/CoursesRoute.jsx'))
const UniversitiesRoute = lazy(() => import('./pages/UniversitiesRoute.jsx'))
const UniversityDetail = lazy(() =>
  import('./pages/UniversitiesRoute.jsx').then((module) => ({
    default: module.UniversityDetail,
  })),
)
const AboutRoute = lazy(() => import('./pages/AboutRoute.jsx'))
const RegularRoute = lazy(() => import('./pages/RegularRoute.jsx'))
const PhDRoute = lazy(() => import('./pages/PhDRoute.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
const StudentSupport = lazy(() => import('./components/StudentSupport.jsx'))
const ServiceUnavailable = lazy(() =>
  import('./pages/ServiceUnavailable.jsx'),
)
const ApplyForm = lazy(() => import('./components/ApplyForm.jsx'))

function AnimatedAppRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Suspense
        fallback={
          <div className="flex min-h-[60vh] items-center justify-center" role="status">
            Loading...
          </div>
        }
      >
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/courses/distance" element={<CoursesRoute />} />
          <Route path="/courses/regular" element={<RegularRoute />} />
          <Route path="/courses/phd" element={<PhDRoute />} />
          <Route path="/universities" element={<UniversitiesRoute />} />
          <Route path="/universities/:slug" element={<UniversityDetail />} />
          <Route path="/about" element={<AboutRoute />} />
          <Route path="/student-support" element={<StudentSupport />} />
          <Route path="/unavailable" element={<ServiceUnavailable />} />
          <Route path="/not-found" element={<NotFound />} />
          <Route path="*" element={<Navigate to="/not-found" replace />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  )
}

function App() {
  const [openedApplyForm, changeApplyFormStatus] = useState(false)
  const [isThemeDark, updateTheme] = useState(false)
  const [courseName, updateCourceName] = useState('')
  const [activeCourseTab, changeActiveCourseTab] = useState('')
  const [formTitle, changeFormTitle] = useState('Enquire Now')
  const location = useLocation()

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      changeFormTitle('Enquire Now')
      changeApplyFormStatus(true)
    }, 10000)

    return () => window.clearTimeout(timeoutId)
  }, [])

  const isMinimalPage =
    location.pathname === '/not-found' || location.pathname === '/unavailable'

  return (
    <HelmetProvider>
      <AppContext.Provider
        value={{
          openedApplyForm,
          isThemeDark,
          updateTheme,
          changeApplyFormStatus,
          courseName,
          updateCourceName,
          activeCourseTab,
          changeActiveCourseTab,
          formTitle,
          changeFormTitle,
        }}
      >
        {!isMinimalPage && <Header />}
        <AnimatedAppRoutes />
        {!isMinimalPage && <Footer />}
        {!isMinimalPage && (
          <Suspense fallback={null}>
            {openedApplyForm ? <ApplyForm /> : <SocialPopup />}
          </Suspense>
        )}
      </AppContext.Provider>
      <SpeedInsights />
      <Analytics />
    </HelmetProvider>
  )
}

export default App
