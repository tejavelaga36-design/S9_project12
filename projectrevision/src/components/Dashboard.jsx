import React from 'react'
import {useNavigate} from "react-router-dom"
const Dashboard = () => {
    const navigate = useNavigate(); // ✅ hook at top level

    const onBtnClick = () => {
        navigate("/exit");
        alert("Okieeeeeeeeeeeeeeeeeeeeeeeeee");
    };

    return (
        <div>
            <h1>Dashboard page</h1>
            <button onClick={onBtnClick}>Go to Exit Page</button>
        </div>
    );
}

export default Dashboard
