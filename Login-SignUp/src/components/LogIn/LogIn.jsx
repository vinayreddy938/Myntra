import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase"; 
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";


const LogIn = () => { 
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const validateEmail = (email) => {
        // Simple regex for email validation
        return /\S+@\S+\.\S+/.test(email);
    };

    async function logIn() {
        // Basic validations
        if (!email || !password) {
            toast.error("Email and password are required!", { position: "top-center" });
            return;
        }

        if (!validateEmail(email)) {
            toast.error("Please enter a valid email address!", { position: "top-center" });
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters long!", { position: "top-center" });
            return;
        }

        // Try Firebase login
        try {
            const result = await signInWithEmailAndPassword(auth, email, password);
            toast.success("Logged in successfully!", { position: "top-center" });
            console.log(result);
            localStorage.setItem("access_token", result._tokenResponse.idToken);
        } catch (err) {
            toast.error(err.message, { position: "bottom-center" });
        } 
        if(localStorage.getItem("access_token")){
            navigate("/home")
            
        }else{
            navigate("/")
        }
    }

    return (
        <div className="container mt-5" style={{ maxWidth: "400px" }}>
            <h1 className="mb-4 text-center">Log In</h1>

            <div className="mb-3">
                <label htmlFor="email" className="form-label">Email</label>
                <input
                    type="email"
                    id="email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div className="mb-3">
                <label htmlFor="password" className="form-label">Password</label>
                <input
                    type="password"
                    id="password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
            </div>

            <button className="btn btn-primary w-100" onClick={logIn}>Log In</button>
              <p className="mt-3 text-center">
        You Don't Have An Account? <Link to="/signUp">Sign Up</Link>
      </p>
        </div>
    );
}

export default LogIn;
