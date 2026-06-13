import React, { useContext } from 'react'
import { SignedIn, SignedOut, RedirectToSignIn, useUser } from '@clerk/clerk-react'
import EmployeeDashboard from './components/Auth/Dashboard/EmployeeDashboard'
import AdminDashboard from './components/Auth/Dashboard/AdminDashboard'
import { AuthContext } from './context/AuthProvider'

function App() {
  const { user, isLoaded } = useUser()
  const [userData] = useContext(AuthContext)

  // Show a minimal loader while Clerk initialises
  if (!isLoaded) {
    return (
      <div className='min-h-screen bg-gray-50 flex items-center justify-center'>
        <div className='flex flex-col items-center gap-3'>
          <div className='w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin'></div>
          <span className='text-sm text-gray-400'>Loading…</span>
        </div>
      </div>
    )
  }

  const userEmail = user?.primaryEmailAddress?.emailAddress
  const isAdmin = userEmail === 'abhayrajput112005@gmail.com'
  const employeeData = userData?.find?.(emp => emp.email === userEmail)

  return (
    <>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
      <SignedIn>
        {isAdmin
          ? <AdminDashboard />
          : <EmployeeDashboard data={employeeData} />
        }
      </SignedIn>
    </>
  )
}

export default App