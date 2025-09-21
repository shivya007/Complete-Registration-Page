import { useState } from "react";
import { FaUser, FaLock, FaEnvelope, FaBirthdayCake } from "react-icons/fa";
import { signupUser } from "../../services/userService";
import { useNavigate } from "react-router-dom";

export default function SignUpCard() {
  const [form, setForm] = useState({
    name: "",
    dob: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState('');
   const [isLoading, setisLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const {name, value} = e.target;
    setForm((prev) =>{
        return {
            ...prev,
            [name]: value,
        }
    })
  };

  const handleSignup = async(e) => {
    e.preventDefault();
    if(!form.name || !form.dob || !form.email || !form.password){
        setError('All fields are required.');
    }
     setisLoading(true);

    try {
        const data = {
            name: form.name,
            dob: form.dob,
            email: form.email,
            password: form.password,
        }
        const response = await signupUser(data);
        console.log("See response from backend in signup: ", response);
        alert(response.message);
        navigate("/");
    } catch (error) {
        setError( error.data.message || 'Signup failed');
    }
    finally{
        setisLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cyan-500 to-teal-400">
      <div className="bg-[#121946] rounded-xl shadow-lg w-[350px] p-6 relative">
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-cyan-400 text-[#121946] px-6 py-2 rounded-md text-center font-semibold">
          SIGN UP
        </div>

        <div className="flex justify-center my-6">
          <div className="w-20 h-20 rounded-full bg-slate-600 flex items-center justify-center text-4xl text-white">
            <FaUser />
          </div>
        </div>

        <form onSubmit={handleSignup} className="space-y-4 text-white">
          <div className="flex items-center bg-[#1c245c] px-4 py-2 rounded">
            <FaUser className="mr-3 text-slate-400" />
            <input type="text" name="name" value={form.name} placeholder="name" className="bg-transparent outline-none text-sm w-full placeholder-slate-400" onChange={handleChange} required/>
          </div>

          <div className="flex items-center bg-[#1c245c] px-4 py-2 rounded">
            <FaBirthdayCake className="mr-3 text-slate-400" />
            <input type="date" name="dob" value={form.dob} className="bg-transparent outline-none text-sm w-full placeholder-slate-400" onChange={handleChange} required />
          </div>

          <div className="flex items-center bg-[#1c245c] px-4 py-2 rounded">
            <FaEnvelope className="mr-3 text-slate-400" />
            <input type="email" name="email" value={form.email} placeholder="email" className="bg-transparent outline-none text-sm w-full placeholder-slate-400" onChange={handleChange} required/>
          </div>

          <div className="flex items-center bg-[#1c245c] px-4 py-2 rounded">
            <FaLock className="mr-3 text-slate-400" />
            <input type="password" name="password" value={form.password} placeholder="password" className="bg-transparent outline-none text-sm w-full placeholder-slate-400" onChange={handleChange} required/>
          </div>

          {error && <p className='text-red-500 text-sm mt-2'>{error}</p>}
          <button
            type="submit"
            className="mt-6 w-full bg-cyan-400 text-[#121946] font-semibold py-2 rounded hover:bg-cyan-300 transition"
          >
            {isLoading ? "Signing up..." : "SIGN UP"}
          </button>
        </form>
      </div>
    </div>
  );
}