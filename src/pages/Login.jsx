import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { authService } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form,setForm] = useState({email:"",password:""});
  const [error,setError] = useState("");
  const [loading,setLoading] = useState(false);
  const { login } = useAuth(); const navigate=useNavigate(); const location=useLocation();
  const submit=async(e)=>{e.preventDefault();setError("");setLoading(true);try{const r=await authService.login(form);login(r.data);navigate(location.state?.from||"/");}catch(err){setError(err.response?.data?.message||"Login failed. Please check your email and password.");}finally{setLoading(false);}};
  return <section className="auth-page"><div className="auth-art"><span className="eyebrow">WELCOME BACK</span><h2>Your style.<br/><em>Your story.</em></h2><p>Sign in to continue your Mahadev Garments experience.</p></div><form className="auth-card" onSubmit={submit}><span className="eyebrow">YOUR ACCOUNT</span><h1>Sign in</h1><label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input type="password" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="Enter your password"/></label>{error&&<p className="form-error">{error}</p>}<button className="btn btn-dark full-btn" disabled={loading}>{loading?"Signing in...":"Sign in"}</button><p className="auth-switch">New to Mahadev? <Link to="/register">Create an account</Link></p></form></section>;
}
