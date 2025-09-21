import { useState } from "react";
import { FaUser, FaLock } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/userService";

function LoginCard() {
  const [form, setForm] = useState({ 
    username: "", 
    password: "", 
    remember: false 
  });

  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => {
      return { 
        ...prev, 
        [name]: type === "checkbox" ? checked : value 
      }});
  };

  const handleLogin = async(e) => {
    e.preventDefault();
    setError("");

    if(!form.username || !form.password){
      const msg = 'Please enter both email and password.';
      setError(msg);
      return;
    }
    setIsLoading(true);

    try {
      const data = {
        name: form.username,
        password: form.password,
      }
      const response = await loginUser(data);
      console.log("see this response from backend in login page: ", response);
      alert(response.message);
      navigate("/");
    } catch (error) {
      const msg = error?.data?.message || "Login failed. Try again.";
      setError(msg);
    }
    finally{
      setIsLoading(false);
    }
  };


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-cyan-500 to-cyan-700">
      <div className="bg-[#0c1c3a] w-[350px] rounded-lg p-6 text-white relative shadow-2xl">
        {/* SIGN IN Header */}
        <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 bg-cyan-400 text-[#0c1c3a] px-6 py-2 rounded-md font-semibold">
          SIGN IN
        </div>

        {/* Avatar */}
        <div className="flex justify-center my-6">
          <div className="w-20 h-20 bg-gray-700 rounded-full flex items-center justify-center">
            <FaUser className="text-3xl text-white" />
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          {/* Username */}
          <div className="flex items-center bg-[#1d2d50] p-2 rounded-md">
            <FaUser className="text-gray-400 mr-2" />
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="username"
              className="bg-transparent outline-none w-full text-sm text-white"
            />
          </div>

          {/* Password */}
          <div className="flex items-center bg-[#1d2d50] p-2 rounded-md">
            <FaLock className="text-gray-400 mr-2" />
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="password"
              className="bg-transparent outline-none w-full text-sm text-white"
            />
          </div>



          {/* Remember me and forgot password */}
          <div className="flex items-center justify-between text-sm mt-2">
            <label className="flex items-center">
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
                className="mr-2"
              />
              Remember me
            </label>
            <a href="#" className="text-cyan-400 hover:underline">Forgot password?</a>
          </div>

          {error && (
            <p className="text-red-400 mt-2 text-sm text-center">{error}</p>
          )
        }
          {/* Submit Button */}
          <button
            type="submit"
            className="w-full mt-4 py-2 rounded-md bg-cyan-400 text-[#0c1c3a] font-semibold hover:bg-cyan-300 transition"
          >
            {isLoading ? "Loading...": "LOGIN"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginCard;