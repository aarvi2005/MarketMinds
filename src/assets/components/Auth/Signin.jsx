import React from 'react';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import './Signin.css';

const Signin = ({
    loginForm,
    setLoginForm,
    showPassword,
    setShowPassword,
    handleLogin,
    setCurrentPage,
    isDark
}) => {
    return (
        <div className={`auth-container ${isDark ? 'dark-mode' : 'light-mode'}`}>
            <video
                autoPlay
                loop
                muted
                playsInline
                className="background-video"
                key={isDark ? 'dark' : 'light'}
            >
                <source src={isDark ? "/BGDARK.mp4" : "/BGLIGHT.mp4"} type="video/mp4" />
            </video>
            <div className="video-overlay"></div>

            <div className="background-blob blob-1"></div>
            <div className="background-blob blob-2"></div>

            <div className="auth-box">
                <div className="auth-title">
                    <h1 className="auth-brand-name">MARKETMINDS</h1>
                    <p className="auth-subtitle">Welcome back, innovator</p>
                </div>

                <h2 className="form-title">Sign In</h2>

                <form className="modern-form" onSubmit={handleLogin}>
                    <div className="form-group">
                        <label className="modern-label">Email</label>
                        <input
                            type="email"
                            value={loginForm.email}
                            onChange={(e) =>
                                setLoginForm({ ...loginForm, email: e.target.value })
                            }
                            className="modern-input"
                            placeholder="your@email.com"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="modern-label">Password</label>
                        <div className="password-container">
                            <input
                                type={showPassword ? 'text' : 'password'}
                                value={loginForm.password}
                                onChange={(e) =>
                                    setLoginForm({
                                        ...loginForm,
                                        password: e.target.value,
                                    })
                                }
                                className="modern-input"
                                placeholder="••••••••"
                                required
                            />
                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button className="modern-submit-btn" type="submit">
                        <span>Sign In</span>
                        <span className="btn-glow"></span>
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Don't have an account?
                        <button
                            className="modern-link-btn"
                            onClick={() => setCurrentPage('signup')}
                        >
                            Sign Up
                        </button>
                    </p>
                </div>

                <button
                    className="modern-back-btn"
                    onClick={() => setCurrentPage('landing')}
                >
                    <ArrowLeft className="btn-icon" size={18} />
                    <span>Back to Home</span>
                </button>
            </div>
        </div>
    );
};

export default Signin;