import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const goToLogin = () => {
    alert("welcome");
    navigate('/login');
  };

  const setValue = () => {
    localStorage.setItem("studid", "2500031410");
    alert("Value Set");
  };

  const removeValue = () => {
    localStorage.removeItem("studid");
    alert("Value Removed");
  };

  const clearValue = () => {
    localStorage.removeItem("studid");
    alert("Value Cleared");
  };

  const clearAll = () => {
    localStorage.clear();
    alert("LocalStorage Cleared");
  };

  return (
    <div>
      <h1>Home Page</h1>

      <button onClick={goToLogin}>Go to Login</button>

      <table border="1">
        <tbody>
          <tr>
            <td>Set Value</td>
            <td>
              <button onClick={setValue}>Set</button>
            </td>
          </tr>

          <tr>
            <td>Remove Value</td>
            <td>
              <button onClick={removeValue}>Remove</button>
            </td>
          </tr>

          <tr>
            <td>Clear Value</td>
            <td>
              <button onClick={clearValue}>Clear</button>
            </td>
          </tr>

          <tr>
            <td>Clear LocalStorage</td>
            <td>
              <button onClick={clearAll}>Clear All</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};

export default Home;