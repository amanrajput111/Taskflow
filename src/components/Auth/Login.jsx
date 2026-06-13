import React, { useState } from 'react'

const Login = ({handleLogin}) => {

    const [email , setEmail ] = useState("")
    const [password , setPassword ] = useState("")

    const submitHandler=(e)=>{

        e.preventDefault()

          handleLogin(email, password)

        // console.log("email is " , {email})
        // console.log("password is " , {password})

        setEmail('')
       setPassword('')
    }
  return (
    <div className='flex items-center justify-center  h-screen w-screen bg-black  text-amber-50'>

        <div className='border-2 border-emerald-200  p-20  rounded-xl'>


            <h1 className='text-3xl font-bold mb-20 px-6'>Login here</h1>
       

         <form  onSubmit={(e)=>{
            submitHandler(e)
         }}
         className='flex  flex-col items-center justify-center' >

            <input 
             value={email}
             onChange={(e)=>{
                setEmail(e.target.value)
            }}
             required className= 'border-2 border-emerald-600 py-4 px-5 outline-none text-amber-50 bg-transparent text-xl rounded-xl' type="email" placeholder='Enter your email' />

            <input

            value={password}
            
            onChange={(e)=>{

                setPassword(e.target.value)
                
            }}
             required className='border-2 border-emerald-600 py-4 px-5 outline-none text-amber-50 bg-transparent text-xl mt-3 rounded-xl' type="password" placeholder='Enter your password'  />

            <button className='bg-emerald-600 py-2 mt-3 px-6 outline-none text-amber-50  text-xl rounded-xl active:scale-95'>Login</button>
         </form>
        

</div>
    </div>
  )
}

export default Login