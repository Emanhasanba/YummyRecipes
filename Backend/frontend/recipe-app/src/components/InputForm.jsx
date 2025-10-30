import React, { useState } from 'react';
import axios from "axios";

function InputForm() {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUP] = useState(false);
  const [error,setError] = useState("");
  const [success,setSuccess] = useState("");


  

  const handelSubmit = async (e) => {
    e.preventDefault();
    let endpoint = isSignUp ? 'register' : 'signin';

    await axios.post(`http://localhost:5000/user/${endpoint}`, { email, password })
   .then((response) => {
  localStorage.setItem("token", response.data.token);
  localStorage.setItem("user", JSON.stringify(response.data.user)); // هكذا تحفظ بيانات المستخدم
  setSuccess(response.data.message)
})
      .catch(err =>setError(err.response.data.message));
  };

  return (
    <div>
      <form className="input-form" onSubmit={handelSubmit}>
        <input
          onChange={(e) => setEmail(e.target.value)}
          name='email'
          className='form-control mt-3'
          type="email"
          placeholder="أدخل بريدك الإلكتروني"
        />
        <input
          onChange={(e) => setPassword(e.target.value)}
          name='password'
          className='form-control mt-3'
          type="password"
          placeholder="أدخل كلمة المرور"
        />
        <button type="submit" className="btn btn-primary w-100 mt-5">
          {isSignUp ? "تسجيل حساب جديد" : "تسجيل الدخول"}
        </button>
        <h5 className='success'>{(success!="")&&success}</h5>

        <h5 className='error'>{(error!="")&&error}</h5>
        <p
          onClick={() => setIsSignUP(!isSignUp)}
          className="mt-3 text-center text-primary fw-bold"
          style={{ cursor: 'pointer' }}
        >
          {isSignUp ? "لديك حساب بالفعل" : "ليس لديك حساب؟"}
        </p>
      </form>
    </div>
  );
}

export default InputForm;
