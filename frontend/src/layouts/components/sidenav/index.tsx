import logoSm from '@/assets/images/logo-sm.png'
import logoKaits from '@/assets/images/logo-kaits.png'
import { useLayoutContext } from '@/context/useLayoutContext'
import AppMenu from '@/layouts/components/sidenav/components/AppMenu'

import {Link} from "react-router";
import { TbMenu4, TbX } from 'react-icons/tb'
import SimpleBar from "simplebar-react";

const Sidenav = () => {
  const { sidenav, hideBackdrop, changeSideNavSize } = useLayoutContext()

  const toggleSidebar = () => {
    changeSideNavSize(sidenav.size === 'on-hover-active' ? 'on-hover' : 'on-hover-active')
  }

  const closeSidebar = () => {
    const html = document.documentElement
    html.classList.toggle('sidebar-enable')
    hideBackdrop()
  }

  return (
    <div className="sidenav-menu">
      <Link to="/" className="logo">
        <span className="logo logo-light">
          <span className="logo-lg">
            <img src={logoKaits} alt="logo"  />
          </span>
          <span className="logo-sm">
            <img src={logoSm} alt="small logo" />
          </span>
        </span>
      </Link>

      <button className="button-on-hover">
        <TbMenu4 onClick={toggleSidebar} className="fs-22 align-middle" />
      </button>

      <button className="button-close-offcanvas">
        <TbX onClick={closeSidebar} className="align-middle" />
      </button>

      <SimpleBar id="sidenav" className="scrollbar">
        <AppMenu />
      </SimpleBar>
    </div>
  )
}

export default Sidenav
