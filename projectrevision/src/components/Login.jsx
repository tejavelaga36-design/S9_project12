import React from 'react'
import { useNavigate} from "react-router-dom"

const Login = () => {
   const navigate = useNavigate(); // ✅ hook at top level

  const onBtnClick = () => {


    navigate("/dashboard"); 
    alert("Okieeeeeeeeeeeeeeeeeeeeeeeeee");
  };

  return (
    <div>
      <h1>Login page</h1>
      <button onClick={onBtnClick}>Go to Dashboard Page</button>
      
      <button onClick={onBtnClick}>Value of Studid</button>
    </div>
  );
}

export default Login