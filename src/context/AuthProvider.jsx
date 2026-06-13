import React, { useEffect, useState } from 'react'

import { createContext } from 'react'
import { getlocalStorage, setlocalStorage } from '../utills/LocalStorage'



export const AuthContext = createContext()

const AuthProvider = ({children}) => {

  // localStorage.clear()

    const [userData, setUserData] = useState("")
  


    useEffect(() => {
      // Version-guard: if seed data changed, wipe and re-seed
      const DATA_VERSION = 'v3'
      if (localStorage.getItem('dataVersion') !== DATA_VERSION) {
        localStorage.clear()
        setlocalStorage()
        localStorage.setItem('dataVersion', DATA_VERSION)
      } else if (!localStorage.getItem('employees')) {
        setlocalStorage()
      }
      const { employees } = getlocalStorage()
      setUserData(employees)
    }, [])    




   
 
  return (
    <>
        <AuthContext.Provider value={[userData,setUserData]}>
      {children}
        </AuthContext.Provider> 
    </>
  )
}

export default AuthProvider
 