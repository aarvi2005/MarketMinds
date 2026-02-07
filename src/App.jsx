import React, { useState, useEffect, useRef } from 'react';
import { BarChart3, Zap, Trophy, Target, Sparkles } from 'lucide-react';
import './App.css';
import Dashboard from "./assets/components/Dashboard.jsx";
import SmartVisibilityOptimizer from "./assets/components/SmartVisibilityOptimizer/SmartVisibilityOptimizer.jsx";
import WebsiteGenerator from "./assets/components/WebsiteGenerator/WebsiteGenerator.jsx";
import GrowthEngine from "./assets/components/GrowthEngine/GrowthEngine.jsx"
import Signup from "./assets/components/Auth/Signup.jsx";
import Signin from "./assets/components/Auth/Signin.jsx";
import LogoCoPilot from "./assets/components/LogoCoPilot/LogoCoPilot.jsx";
import CampaignOrganizer from './assets/components/CampaignOrganizer/CampaignOrganizer.jsx';

// --- THEME TOGGLE COMPONENT ---
const ThemeToggle = ({ isDark, setIsDark }) => {
    return (
        <button
            className={`theme-toggle ${isDark ? 'dark' : 'light'}`}
            onClick={() => setIsDark(!isDark)}
            aria-label="Toggle theme"
        >
            <span className="toggle-track">
                <span className="toggle-thumb"></span>
            </span>
            <span className="toggle-label">{isDark ? 'DARK' : 'LIGHT'}</span>
        </button>
    );
};

// --- LANDING PAGE ---
const LandingPage = ({ scrolled, setCurrentPage, isDark }) => (
    <div className={`landing-container ${isDark ? 'dark-mode' : 'light-mode'}`}>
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
        <div className="background-blob blob-3"></div>

        <div className={`hero-section ${scrolled ? 'scrolled' : ''}`}>
            <div className="hero-content-wrapper">
                <div className="logo-container">
                    <Sparkles className="logo-icon" size={24} />
                    <h1 className="main-title">MARKETMINDS</h1>
                    <Sparkles className="logo-icon" size={24} />
                </div>

                <div className="tagline-container">
                    <p className="sub-tagline">AI-Powered Branding | Analytics | Content Creation</p>
                </div>

                <div className="features-list">
                    <div className="feature-item">
                        <BarChart3 size={20} className="feature-icon" />
                        <span>Business Analytics</span>
                    </div>
                    <div className="feature-item">
                        <Zap size={20} className="feature-icon" />
                        <span>Reel Scripts</span>
                    </div>
                    <div className="feature-item">
                        <Trophy size={20} className="feature-icon" />
                        <span>Logo Design</span>
                    </div>
                </div>

                <button className="modern-cta-btn" onClick={() => setCurrentPage('signin')}>
                    <span>Get Started</span>
                    <span className="btn-glow"></span>
                </button>

                <div className="scroll-indicator">
                    <Target size={24} />
                </div>
            </div>
        </div>

        <div className={`about-section ${scrolled ? 'visible' : ''}`}>
            <div className="about-container-box">
                <div className="about-header">
                    <h2 className="about-title">Empowering Innovation</h2>
                    <div className="title-underline"></div>
                </div>

                <div className="about-content">
                    <p className="about-lead">
                        MarketMinds is more than just a toolkit; it's a digital architect for your business vision.
                    </p>
                    <p className="about-description">
                        We specialize in bridging the gap between high-level AI intelligence and practical business growth.
                        Our platform allows creators and entrepreneurs to automate their branding, analyze market movements
                        with precision, and generate high-impact content in seconds.
                    </p>
                </div>

                <div className="about-features-grid">
                    <div className="about-feature-item">
                        <h4>Next-Gen AI</h4>
                        <p>Utilizing advanced neural networks to predict market trends before they happen.</p>
                    </div>
                    <div className="about-feature-item">
                        <h4>Creative Edge</h4>
                        <p>Turn raw ideas into professional-grade logos and scripts instantly.</p>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

// --- APP COMPONENT ---
const App = () => {
    const [currentUser, setCurrentUser] = useState(localStorage.getItem('userName') || '');
    const [currentPage, setCurrentPage] = useState('landing');
    const [scrolled, setScrolled] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [isDark, setIsDark] = useState(false);
    const [loginForm, setLoginForm] = useState({ email: '', password: '' });
    const [signupForm, setSignupForm] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });

    useEffect(() => {
        const handleScroll = () => {
            if (currentPage === 'landing') {
                setScrolled(window.scrollY > 100);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [currentPage]);

    const validateEmail = (email) => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    };

    // ✅ ADDED: password validation helper
    const validatePassword = (password) => {
        // min 8 chars, at least one letter and one number
        const re = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/;
        return re.test(password);
    };

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!validateEmail(loginForm.email)) {
            alert('Please enter a valid email address.');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: loginForm.email.toLowerCase().trim(),
                    password: loginForm.password,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('userName', data.userName);
                localStorage.setItem('userEmail', data.userEmail);

                setCurrentUser(data.userName);
                alert(`Welcome back, ${data.userName}!`);
                setCurrentPage('Dashboard');
            } else {
                alert(data.error);
            }
        } catch (error) {
            console.error('Login error:', error);
            alert('Could not connect to the server. Is your backend running?');
        }
    };

    const handleSignup = async (e) => {
        e.preventDefault();

        // ✅ ADDED: email validation
        if (!validateEmail(signupForm.email)) {
            alert('Please enter a valid email address.');
            return;
        }

        // ✅ ADDED: password strength validation
        if (!validatePassword(signupForm.password)) {
            alert('Password must be at least 8 characters long and contain both letters and numbers.');
            return;
        }

        if (signupForm.password !== signupForm.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/api/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: signupForm.name,
                    email: signupForm.email,
                    password: signupForm.password,
                }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('userName', data.userName);
                localStorage.setItem('userEmail', signupForm.email.toLowerCase().trim());

                setCurrentUser(data.userName);
                alert(`Account created successfully!`);
                setCurrentPage('signin');
            } else {
                alert(data.error);
            }
        } catch (error) {
            console.error("Signup error:", error);
            alert("Could not connect to the server.");
        }
    };

    function handleLogout() {
        localStorage.removeItem('token');
        localStorage.removeItem('userName');
        localStorage.removeItem('userEmail');
        setCurrentUser('');
        setCurrentPage('landing');
    }

    const renderPage = () => {
        switch (currentPage) {
            case 'signin':
                return (
                    <Signin
                        loginForm={loginForm}
                        setLoginForm={setLoginForm}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                        handleLogin={handleLogin}
                        setCurrentPage={setCurrentPage}
                        isDark={isDark}
                    />
                );

            case 'signup':
                return (
                    <Signup
                        signupForm={signupForm}
                        setSignupForm={setSignupForm}
                        showPassword={showPassword}
                        setShowPassword={setShowPassword}
                        handleSignup={handleSignup}
                        setCurrentPage={setCurrentPage}
                        isDark={isDark}
                    />
                );

            case 'optimizer':
                return <SmartVisibilityOptimizer setCurrentPage={setCurrentPage} isDark={isDark} />;

            case 'Dashboard':
                return <Dashboard userName={currentUser} onLogout={handleLogout} setCurrentPage={setCurrentPage} isDark={isDark} />;

            case 'website-gen':
                return <WebsiteGenerator setCurrentPage={setCurrentPage} isDark={isDark} />;

            case 'growth-eng':
                return <GrowthEngine setCurrentPage={setCurrentPage} isDark={isDark} />;

            case 'logo-gen':
                return <LogoCoPilot setCurrentPage={setCurrentPage} isDark={isDark} />;

            case 'camp-org':
                return <CampaignOrganizer setCurrentPage={setCurrentPage} isDark={isDark} />;

            default:
                return <LandingPage scrolled={scrolled} setCurrentPage={setCurrentPage} isDark={isDark} />;
        }
    };

    return (
        <div className={`App ${isDark ? 'dark-theme' : 'light-theme'}`}>
            <ThemeToggle isDark={isDark} setIsDark={setIsDark} />
            {renderPage()}
        </div>
    );
};

export default App;
