import { Outlet } from 'react-router-dom'
import TopBar from '../components/TopBar.jsx'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import RunningText from '../components/RunningText.jsx'

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white pb-9 text-dark">
      <TopBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <RunningText />
    </div>
  )
}