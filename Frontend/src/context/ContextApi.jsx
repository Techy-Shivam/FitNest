import React, { createContext } from 'react'

export const authDataContext=createContext()

const ContextApi = ({children}) => {

 let url="http://localhost:3000"

  let value={
    url
  }

  return (
    <div>
        <authDataContext.Provider value={value}>
            {children}
        </authDataContext.Provider>
    </div>
  )
}

export default ContextApi