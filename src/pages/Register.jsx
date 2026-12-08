import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const [form,setForm]=useState({name:"",email:"",password:""});
  const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  const {login}=useAuth(); const navigate=useNavigate();
  const submit=async(e)=>{e.preventDefault();setError("");setLoading(true);try{const r=await authService.register(form);login(r.data);navigate("/");}catch(err){setError(err.response?.data?.message||"Registration failed. This email may already be registered.");}finally{setLoading(false);}};
  return <section className="auth-page"><div className="auth-art"><span className="eyebrow">JOIN THE COMMUNITY</span><h2>Find your<br/><em>everyday look.</em></h2><p>Create an account for a smoother shopping experience.</p></div><form className="auth-card" onSubmit={submit}><span className="eyebrow">GET STARTED</span><h1>Create account</h1><label>Full name<input required value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Your name"/></label><label>Email address<input type="email" required value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input type="password" minLength="8" required value={form.password} onChange={e=>setForm({...form,password:e.target.value})} placeholder="At least 8 characters"/></label>{error&&<p className="form-error">{error}</p>}<button className="btn btn-dark full-btn" disabled={loading}>{loading?"Creating...":"Create account"}</button><p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p></form></section>;
}
