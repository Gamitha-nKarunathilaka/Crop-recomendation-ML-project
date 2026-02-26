import { useState } from "react"


export default function LoginPage(){
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");


    return(
         <div className="flex items-center justify-center min-h-screen px-4 bg-gradient-to-br from-blue-600 to-indigo-700">
      
      <div className="w-full max-w-md p-8 bg-white shadow-xl rounded-2xl">
        
        {/* Title */}
        <h2 className="mb-6 text-3xl font-bold text-center text-gray-800">
          Login
        </h2>

        {/* Form */}
        <form className="space-y-4">
          
          {/* Email */}
          <div>
            <label className="block mb-1 text-gray-600">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              onChange={
                (e)=>{
                    setEmail(e.target.value)
                   
                }
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block mb-1 text-gray-600">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              
              onChange={
                (e)=>{
                    setPassword(e.target.value)
                   
                }
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Remember + Forgot */}
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-600">
              <input type="checkbox" className="mr-2" />
              Remember me
            </label>
            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Button */}
          <button 
            className="w-full py-2 font-semibold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Login
          </button>
        </form>

        {/* Register */}
        <p className="mt-6 text-sm text-center text-gray-600">
          Don’t have an account?
          <a href="#" className="ml-1 font-medium text-blue-600 hover:underline">
            Sign up
          </a>
        </p>

      </div>
    </div>
    )
}