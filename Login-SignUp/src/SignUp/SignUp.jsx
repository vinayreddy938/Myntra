import { useState } from 'react';
import { auth, db } from '../components/firebase';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { setDoc, doc } from 'firebase/firestore';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

const SignUp = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  });

  function handleChange(e) {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  }

  
  const validateEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const validatePhone = (phone) => /^\+\d{1,3}\d{7,14}$/.test(phone);

  async function submitForm() {
    const { name, email, mobile, password, confirmPassword } = formData;

    
    if (!name || !email || !mobile || !password || !confirmPassword) {
      toast.error("All fields are required!", { position: "top-center" });
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Invalid email address!", { position: "top-center" });
      return;
    }

    if (!validatePhone(mobile)) {
      toast.error("Invalid phone number! Include country code (e.g., +91)", { position: "top-center" });
      return;
    }

    if (password.length < 6) {
      toast.error("Password must be at least 6 characters!", { position: "top-center" });
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match!", { position: "top-center" });
      return;
    }

    try {
      await createUserWithEmailAndPassword(auth, email, password);
      const user = auth.currentUser;

      if (user) {
        await setDoc(doc(db, "Users", user.uid), { name, email, mobile });
        toast.success("User registered successfully!", { position: "top-center" });
      }

    } catch (err) {
      toast.error("Email already exists or invalid credentials!", { position: "bottom-center" });
      console.error(err);
    }
  }

  return (
    <div className="container mt-5" style={{ maxWidth: "500px" }}>
      <h1 className="mb-4 text-center">Register</h1>

      <div className="mb-3">
        <label htmlFor="name" className="form-label">Name</label>
        <input type="text" id="name" className="form-control" value={formData.name} onChange={handleChange} />
      </div>

      <div className="mb-3">
        <label htmlFor="email" className="form-label">Email</label>
        <input type="email" id="email" className="form-control" value={formData.email} onChange={handleChange} />
      </div>

      <div className="mb-3">
        <label htmlFor="mobile" className="form-label">Mobile (+CountryCode)</label>
        <input type="tel" id="mobile" className="form-control" value={formData.mobile} onChange={handleChange} placeholder="+91XXXXXXXXXX" />
      </div>

      <div className="mb-3">
        <label htmlFor="password" className="form-label">Password</label>
        <input type="password" id="password" className="form-control" value={formData.password} onChange={handleChange} />
      </div>

      <div className="mb-3">
        <label htmlFor="confirmPassword" className="form-label">Confirm Password</label>
        <input type="password" id="confirmPassword" className="form-control" value={formData.confirmPassword} onChange={handleChange} />
      </div>

      <button className="btn btn-primary w-100" onClick={submitForm}>Sign Up</button>
      <p className="mt-3 text-center">
        Already have an account? <Link to="/">Log In</Link>
      </p>
    </div>
  );
};

export default SignUp;
