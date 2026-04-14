import { createContext, useState } from "react"

export let Auth = createContext()

export let AuthContextProvider = ({children})=>{
    const[registeredAdmins, setRegisteredAdmins] = useState([])
    const [loggedInAdmin, setLoggedInAdmin] = useState(null);


   return(
    <Auth.Provider value={{registeredAdmins , loggedInAdmin , setRegisteredAdmins , setLoggedInAdmin}}>
        {children}
    </Auth.Provider>
   )
}


