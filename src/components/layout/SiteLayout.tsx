import { Outlet } from 'react-router-dom'
import HeaderBottom from './HeaderBottom'
import HeaderMiddle from './HeaderMiddle'
import HeaderTop from './HeaderTop'
import HeaderTopNotice from './HeaderTopNotice'
import Footer from './Footer'

export default function SiteLayout() {
  return (
    <>
      <header className="header">
        <HeaderTopNotice />
        <HeaderTop />
        <HeaderMiddle />
        <HeaderBottom />
      </header>

      <main className="main">
        <Outlet />
      </main>

      <Footer />
    </>
  )
}
