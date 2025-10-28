
import { useLayoutContext } from '@/context/useLayoutContext'
import ThemeToggler from '@/layouts/components/topbar/components/ThemeToggler'
import UserProfile from '@/layouts/components/topbar/components/UserProfile'

import {Link} from "react-router";
import { Container, FormControl } from 'react-bootstrap'
import { LuSearch } from 'react-icons/lu'
import { TbMenu4 } from 'react-icons/tb'

import logoKaits from '@/assets/images/logo-kaits.png'
import logoSm from '@/assets/images/logo-sm.png'

const Topbar = () => {
  const { sidenav, changeSideNavSize, showBackdrop } = useLayoutContext()

  const toggleSideNav = () => {
    const html = document.documentElement
    const currentSize = html.getAttribute('data-sidenav-size')

    if (currentSize === 'offcanvas') {
      html.classList.toggle('sidebar-enable')
      showBackdrop()
    } else if (sidenav.size === 'compact') {
      changeSideNavSize(currentSize === 'compact' ? 'condensed' : 'compact', false)
    } else {
      changeSideNavSize(currentSize === 'condensed' ? 'default' : 'condensed')
    }
  }

  return (
    <header className="app-topbar">
      <Container fluid className="topbar-menu">
        <div className="d-flex align-items-center gap-2">
          <div className="logo-topbar">
            <Link to="/" className="logo-light">
              <span className="logo-lg">
                <img src={logoKaits} alt="logo"  />
              </span>
              <span className="logo-sm">
                <img src={logoSm} alt="small logo"  />
              </span>
            </Link>
          </div>

          <button onClick={toggleSideNav} className="sidenav-toggle-button btn btn-default btn-icon">
            <TbMenu4 className="fs-22" />
          </button>

        </div>

        <div className="d-flex align-items-center gap-2">
          <ThemeToggler />
        </div>
      </Container>
    </header>
  )
}

export default Topbar
