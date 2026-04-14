import { useAuthContext } from '../../../shared/hooks/useContextData'
import { nanoid } from 'nanoid'
import { storage } from '../../../utils/localStorage'
import { useNavigate } from 'react-router'
import { useRHF } from '../../../shared/hooks/useRHF'

const useAuth = () => {
    const{register , reset , handleSubmit , errors } = useRHF()

    let{registeredAdmins, setRegisteredAdmins , setLoggedInAdmin} = useAuthContext()
    
    let navigate = useNavigate()

    
    let handleLoginFormSubmit = (data)=>{
        let admin = registeredAdmins.find(
            (elem) => elem.email === data.email && elem.password === data.password
        )

        if(!admin){
            alert("login failed Admin not found")
            return
        }

        setLoggedInAdmin(admin)
        storage.set('logged admin', admin)
         alert("admin logged in");
         reset();
    }

    let handleRegisterFormSubmit = (data)=>{
        let arr = [...registeredAdmins , {...data , id:nanoid()}]
        setRegisteredAdmins(arr)
        storage.set("reg admins" , arr)
        alert("Admin registered")
        reset()
    }

  return {
    handleRegisterFormSubmit,
    handleLoginFormSubmit,
    navigate,
    register ,
    handleSubmit,
    errors
  }
}

export default useAuth
