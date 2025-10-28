
import { LayoutProvider } from '@/context/useLayoutContext'
import { AuthProvider } from '@/context/useAuthContext'
import type { ChildrenType } from '@/types'
import { CookiesProvider } from 'react-cookie';

const AppWrapper = ({ children }: ChildrenType) => {
  return (
    <CookiesProvider defaultSetOptions={{ path: '/' }}>
      <AuthProvider>
        <LayoutProvider>
          {children}
        </LayoutProvider>
      </AuthProvider>
    </CookiesProvider>
  )
}

export default AppWrapper
