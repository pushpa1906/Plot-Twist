import { Outlet } from 'react-router'
import Header from './Header.tsx'
import PageContainer from './PageContainer.tsx'

export default function AppLayout() {
  return (
    <>
      <Header />
      <PageContainer className="py-8">
        <Outlet />
      </PageContainer>
    </>
  )
}
