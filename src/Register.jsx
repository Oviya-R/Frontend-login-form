import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import bg from "./assets/bgimg2.png"

function Register() {
  const [user, setuser] = useState("");
  const [pass, setpass] = useState("");
  const navigate = useNavigate();

  function handleuser(evt) {
    setuser(evt.target.value);
  }

  function handlepass(evt) {
    setpass(evt.target.value);
  }

  function register(e) {
    e.preventDefault();
    axios
      .post("https://backend-login-form-fi46.onrender.com/register", { username: user, password: pass })
      .then((res) => {
        if (res.data.success) {
          alert("Registered Successfully ✅");
          navigate("/");
        } else {
          alert("Registration Failed ❌");
        }
      })
      .catch(() => {
        alert("Something went wrong, try again!");
      });
  }

  return (
    <div
      className="flex items-center justify-center min-h-screen bg-cover"
      style={{backgroundImage:`url(${bg})`}}
    >
      <div className="bg-white/40 p-8 rounded-2xl shadow-lg w-96 text-center">
        <h2 className="text-2xl font-bold mb-6">Register</h2>
        <form onSubmit={register} className="space-y-4">
          <input
            onChange={handleuser}
            name="username"
            type="text"
            placeholder="Username"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required/>
          <input
            onChange={handlepass}
            name="password"
            type="password"
            placeholder="Password"
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required/>
          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition">
            Register
          </button>
        </form>
        <p className="mt-4 text-sm">
          Already have an account?{" "}
          <Link to="/" className="text-blue-600 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
