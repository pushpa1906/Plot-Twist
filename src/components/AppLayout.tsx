import { Outlet } from 'react-router'
import Header from './Header.tsx'

export default function AppLayout() {
  return (
    <>
      <Header />
      <main className="px-4 py-8 sm:px-8 lg:px-14">
        <Outlet />
      </main>
    </>
  )
}
