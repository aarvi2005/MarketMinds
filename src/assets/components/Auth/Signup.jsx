import React from 'react';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
import './Signup.css';

const Signup = ({
    signupForm,
    setSignupForm,
    showPassword,
    setShowPassword,
    handleSignup,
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
                    <p className="auth-subtitle">Start your business transformation</p>
                </div>

                <h2 className="form-title">Create Account</h2>

                <form className="modern-form" onSubmit={handleSignup}>
                    <div className="form-group">
                        <label className="modern-label">Full Name</label>
                        <input
                            type="text"
                            value={signupForm.name}
                            onChange={(e) =>
                                setSignupForm({ ...signupForm, name: e.target.value })
                            }
                            className="modern-input"
                            placeholder="Seah Dixit"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="modern-label">Email</label>
                        <input
                            type="email"
                            value={signupForm.email}
                            onChange={(e) =>
                                setSignupForm({ ...signupForm, email: e.target.value })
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
                                value={signupForm.password}
                                onChange={(e) =>
                                    setSignupForm({ ...signupForm, password: e.target.value })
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

                    <div className="form-group">
                        <label className="modern-label">Confirm Password</label>
                        <input
                            type={showPassword ? 'text' : 'password'}
                            value={signupForm.confirmPassword}
                            onChange={(e) =>
                                setSignupForm({
                                    ...signupForm,
                                    confirmPassword: e.target.value,
                                })
                            }
                            className="modern-input"
                            placeholder="••••••••"
                            required
                        />
                    </div>

                    <button className="modern-submit-btn" type="submit">
                        <span>Create Account</span>
                        <span className="btn-glow"></span>
                    </button>
                </form>

                <div className="auth-footer">
                    <p>
                        Already have an account?
                        <button
                            className="modern-link-btn"
                            onClick={() => setCurrentPage('signin')}
                        >
                            Sign In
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

export default Signup;