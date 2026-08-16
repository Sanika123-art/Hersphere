import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Register() {

    const navigate = useNavigate();

    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [age, setAge] = useState("");
    const [dateOfBirth, setDateOfBirth] = useState("");

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        setMessage("");
        setError("");

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        full_name: fullName,
                        email: email,
                        password: password,
                        age: age,
                        date_of_birth: dateOfBirth
                    })
                }
            );

            const data = await response.json();

            console.log(data);

            if (data.success) {

                setMessage(data.message);

                setTimeout(() => {
                    navigate("/login");
                }, 1500);

            } else {

                setError(data.message);

            }

        } catch (error) {

            console.error(error);

            setError("Unable to connect to server");

        }
    };

    return (

        <div className="login-page">

            {/* LEFT SIDE */}

            <div className="login-left">

                <div className="brand-section">

                    <h1 className="brand-name">
                        Her<span>Sphere</span>
                    </h1>

                    <h2>
                        Your health,<br />
                        your space,<br />
                        your journey.
                    </h2>

                    <p>
                        Create your HerSphere account and
                        begin your health journey with us.
                    </p>

                </div>

            </div>


            {/* RIGHT SIDE */}

            <div className="login-right">

                <div className="login-card">

                    <div className="login-heading">

                        <div className="heart-icon">
                            ♡
                        </div>

                        <h2>
                            Create Account
                        </h2>

                        <p>
                            Join HerSphere today
                        </p>

                    </div>


                    <form onSubmit={handleRegister}>

                        {/* Full Name */}

                        <div className="input-group-custom">

                            <label>
                                Full Name
                            </label>

                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={fullName}
                                onChange={(e) =>
                                    setFullName(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* Email */}

                        <div className="input-group-custom">

                            <label>
                                Email Address
                            </label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* Password */}

                        <div className="input-group-custom">

                            <label>
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* Age */}

                        <div className="input-group-custom">

                            <label>
                                Age
                            </label>

                            <input
                                type="number"
                                placeholder="Enter your age"
                                value={age}
                                onChange={(e) =>
                                    setAge(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* Date of Birth */}

                        <div className="input-group-custom">

                            <label>
                                Date of Birth
                            </label>

                            <input
                                type="date"
                                value={dateOfBirth}
                                onChange={(e) =>
                                    setDateOfBirth(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* Error */}

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}


                        {/* Success */}

                        {message && (
                            <div className="alert alert-success">
                                {message}
                            </div>
                        )}


                        {/* Register Button */}

                        <button
                            type="submit"
                            className="login-button"
                        >
                            Create Account
                        </button>

                    </form>


                    {/* Login */}

                    <p className="register-text">

                        Already have an account?

                        <Link to="/login">
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Register;