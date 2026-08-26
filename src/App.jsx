import React, { useState } from 'react'

const App = () => {
  const [formValues,setValues]= useState(
    {
      Username:"",
      Email:"",
      Password:""
    }
  )
  const [errors,seterrors]=useState({})
  function validation(){
    const allerrors={}
    if(!formValues.Username){
      allerrors.usernameer="Istifadeci adi daxil edilmelidir"
    }
    if (!formValues.Email) {
      allerrors.emailerr = "Email daxil edilmelidir"
    } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(formValues.Email)) {
      allerrors.emailerr = "Duzgun Email daxil edin"
    }
    if (!formValues.Password) {
      allerrors.passworderr = "Sifre daxil edilmelidir"
    } else if (formValues.Password.length < 8) {
      allerrors.passworderr = "Sifre en azi 8 simvoldan ibaret olmalidir"
    }
    return allerrors
  }

  const changeValues=(e)=>{
    const {value,name}=e.target;
    setValues((prev)=>({...prev,[name]:value}))
  }
  function onsubmited(e) {
    e.preventDefault()
    const validateform = validation()
    seterrors(validateform)
    if (Object.keys(validateform).length === 0) {
      console.log("Form uqurla gonderildi:", formValues)
    }
  }
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <form onSubmit={(e)=>onsubmited(e)} className="w-full max-w-sm bg-white rounded-lg border border-gray-200 p-6 space-y-4">
          <div>
            <input 
              type="text" 
              placeholder='Username' 
              name='Username' 
              value={formValues.Username} 
              onChange={(e)=>{changeValues(e)}}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500 text-sm"
            />
            {errors.usernameer && <p className="text-red-500 text-xs mt-1">{errors.usernameer}</p>}
          </div>
          <div>
            <input 
              type="email" 
              placeholder='Email' 
              name='Email' 
              value={formValues.Email}  
              onChange={(e)=>{changeValues(e)}}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500 text-sm"
            />
            {errors.emailerr && <p className="text-red-500 text-xs mt-1">{errors.emailerr}</p>}
          </div>
          <div>
            <input 
              type="password" 
              placeholder='Password' 
              name='Password' 
              value={formValues.Password} 
              onChange={(e)=>{changeValues(e)}}
              className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-gray-500 text-sm"
            />
            {errors.passworderr && <p className="text-red-500 text-xs mt-1">{errors.passworderr}</p>}
          </div>
          
          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm font-medium transition">
            Register
          </button>
      </form>
    </div>
  )
}
export default App