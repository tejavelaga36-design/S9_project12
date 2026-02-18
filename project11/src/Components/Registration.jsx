import React, { useState } from 'react'
import './Registration.css'

const Register = () => {

    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [status, setStatus] = useState("Not Valid")

    const btnSubmitClick = () => {
        alert("I am submit button")
    }

    const btnResetClick = () => {
        setUsername("")
        setPassword("")
        setConfirmPassword("")
        setStatus("Not Valid")
        alert("Reset button clicked")
    }

    const validateUsername = (value) => {
        if (value.length >= 8) {
            setStatus("Valid")
        } else {
            setStatus("Not Valid")
        }
    }

    const isFormValid =
        status === "Valid" &&
        password !== "" &&
        password === confirmPassword

    return (
        <div className="registration">

            <table className="registration-table">
                <tbody>

                    <tr>
                        <td><h3 className="card-title">Register</h3></td>
                    </tr>

                    <tr>
                        <td>
                            <input
                                type="text"
                                placeholder="Enter the username"
                                value={username}
                                onChange={(e) => {
                                    setUsername(e.target.value)
                                    validateUsername(e.target.value)
                                }}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <input
                                type="password"
                                placeholder="Enter the password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <input
                                type="password"
                                placeholder="Confirm password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <input type="text" placeholder="Enter the email id" />
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <h5 className="status">
                                {username} <span className={status === "Valid" ? "status-pill status-valid" : "status-pill status-invalid"}>::: {status}</span>
                                <br />
                                
                            </h5>
                        </td>
                    </tr>

                    <tr>
                        <td>
                            <button
                                disabled={!isFormValid}
                                onClick={btnSubmitClick}
                            >
                                Submit
                            </button>

                            &nbsp;

                            <button onClick={btnResetClick}>
                                Reset
                            </button>
                        </td>
                    </tr>

                </tbody>
            </table>
        </div>
    )
}

export default Register