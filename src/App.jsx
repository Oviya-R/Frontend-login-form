import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import bg from "./assets/bgimg.png"

function App() {
  const [user, setuser] = useState("");
  const [pass, setpass] = useState("");

  function handleuser(evt) {
    setuser(evt.target.value);
  }
  function handlepass(evt) {
    setpass(evt.target.value);
  }

  function check(e) {
    e.preventDefault();
    axios.get(`https://backend-login-form-fi46.onrender.com/login?username=${user}&password=${pass}`)
      .then((data) => {
        if (data.data === true) {
          alert("Login Successful");
        } else {
          alert("Login Failed");
        }
      });
  }

  return (
    <div className="flex items-center justify-center min-h-screen" style={{ backgroundImage: `url(${bg})` }}>
      <div className="bg-white/40 p-8 rounded-2xl shadow-lg w-96 text-center">
        <h2 className="text-2xl font-bold mb-6 animate-pulse ">Welcome !!!</h2>
        <form onSubmit={check} className="space-y-4">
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
            className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            Login
          </button>
        </form>
        <p className="mt-4 text-sm">
          Do you haven’t account?{" "}
          <Link to="/register" className="text-blue-600 font-semibold">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
}

export default App;
