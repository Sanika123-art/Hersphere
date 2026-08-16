import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    const handleLogin = async (e) => {

        e.preventDefault();

        setError("");
        setLoading(true);

        try {

            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        email: email,
                        password: password
                    })
                }
            );

            const data = await response.json();

            console.log(data);


            if (data.success) {

                // Save JWT token
                localStorage.setItem(
                    "token",
                    data.token
                );

                // Save user information
                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

                // Go to dashboard
                navigate("/dashboard");

            } else {

                setError(data.message);

            }

        } catch (error) {

            console.error(error);

            setError(
                "Unable to connect to server"
            );

        } finally {

            setLoading(false);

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
                        A trusted space designed to help women
                        understand, track and care for their health.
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
                            Welcome Back
                        </h2>

                        <p>
                            Login to continue your HerSphere journey
                        </p>

                    </div>


                    <form onSubmit={handleLogin}>

                        {/* EMAIL */}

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


                        {/* PASSWORD */}

                        <div className="input-group-custom">

                            <label>
                                Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                        </div>


                        {/* FORGOT PASSWORD */}

                        <div className="forgot-password">

                            <Link to="/forgot-password">
                                Forgot Password?
                            </Link>

                        </div>


                        {/* ERROR */}

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            className="login-button"
                            disabled={loading}
                        >

                            {loading
                                ? "Logging in..."
                                : "Login"
                            }

                        </button>

                    </form>


                    {/* REGISTER */}

                    <p className="register-text">

                        Don't have an account?

                        <Link to="/register">
                            Create Account
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
}

export default Login;