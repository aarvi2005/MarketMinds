import React, { useState, useEffect, useRef } from 'react';
import {
    User, BarChart3, Activity, Sparkles, FileText,
    Hand, Palette, Globe, Trophy, Megaphone, LogOut
} from 'lucide-react';
import SmartVisibilityOptimizer from './SmartVisibilityOptimizer/SmartVisibilityOptimizer.jsx';
import CampaignOrganizer from './CampaignOrganizer/CampaignOrganizer.jsx';
import './Dashboard.css';
import LogoCoPilot from './LogoCoPilot/LogoCoPilot.jsx';
import GrowthEngine from './GrowthEngine/GrowthEngine.jsx';
import WebsiteGenerator from './WebsiteGenerator/WebsiteGenerator.jsx'
const Dashboard = ({ userName, onLogout, setCurrentPage, isDark }) => {
    const [activeModule, setActiveModule] = useState(null);
    const [userProfile, setUserProfile] = useState(null);
    const [showProfileDropdown, setShowProfileDropdown] = useState(false);
    const [activityLogs, setActivityLogs] = useState({});
    const [profileTab, setProfileTab] = useState('overview'); // overview, brand, activity
    const [brandProfile, setBrandProfile] = useState({
        brandVoice: localStorage.getItem('brandVoice') || 'professional',
        targetIndustry: localStorage.getItem('targetIndustry') || '',
        brandColors: JSON.parse(localStorage.getItem('brandColors') || '["#667eea", "#764ba2", "#f093fb"]')
    });
    const dropdownRef = useRef(null);

    // Fetch user profile data
    useEffect(() => {
        const fetchUserProfile = async () => {
            try {
                const token = localStorage.getItem('token');
                const userEmail = localStorage.getItem('userEmail');

                if (!token || !userEmail) return;

                const response = await fetch('http://127.0.0.1:5000/api/user-profile', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ email: userEmail })
                });

                if (response.ok) {
                    const data = await response.json();
                    setUserProfile(data);
                }
            } catch (error) {
                console.error('Error fetching user profile:', error);
            }
        };

        fetchUserProfile();
    }, []);

    // Fetch activity logs for all modules
    useEffect(() => {
        const fetchActivityLogs = async () => {
            try {
                const token = localStorage.getItem('token');
                const userEmail = localStorage.getItem('userEmail');

                if (!token || !userEmail) return;

                const response = await fetch('http://127.0.0.1:5000/api/activity-logs', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify({ email: userEmail })
                });

                if (response.ok) {
                    const data = await response.json();
                    setActivityLogs(data.logs || {});
                }
            } catch (error) {
                console.error('Error fetching activity logs:', error);
            }
        };

        if (!activeModule) {
            fetchActivityLogs();
        }
    }, [activeModule]);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowProfileDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Save brand profile changes
    const saveBrandProfile = (updates) => {
        const newProfile = { ...brandProfile, ...updates };
        setBrandProfile(newProfile);
        localStorage.setItem('brandVoice', newProfile.brandVoice);
        localStorage.setItem('targetIndustry', newProfile.targetIndustry);
        localStorage.setItem('brandColors', JSON.stringify(newProfile.brandColors));
    };

    // Calculate analytics
    const getAnalytics = () => {
        const totalStrategies = Object.keys(activityLogs).length;
        const moduleUsage = Object.entries(activityLogs).map(([module, log]) => ({
            name: module,
            count: 1 // In production, this would be actual usage count
        }));

        const mostUsed = moduleUsage.reduce((max, module) =>
            module.count > (max?.count || 0) ? module : max, null
        );

        return {
            totalStrategies,
            moduleUsage,
            mostUsed,
            storageUsed: Math.min((totalStrategies / 50) * 100, 100) // Mock storage %
        };
    };

    const handleModuleClick = (moduleName) => {
        setActiveModule(moduleName);
    };

    const handleBackToDashboard = () => {
        setActiveModule(null);
    };

    const formatDate = (dateString) => {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getModuleActivity = (moduleName) => {
        const log = activityLogs[moduleName];
        if (!log) return null;

        return {
            lastUsed: formatDate(log.timestamp),
            summary: log.summary_text
        };
    };

    const renderActiveModule = () => {
        switch (activeModule) {
            case 'optimizer':
                return <SmartVisibilityOptimizer isDark={isDark} setCurrentPage={handleBackToDashboard} />;
            case 'camp-org':
                return <CampaignOrganizer isDark={isDark} setCurrentPage={handleBackToDashboard} />;
            case 'logo-gen':
                return <LogoCoPilot isDark={isDark} setCurrentPage={handleBackToDashboard} />;
            case 'website-gen':
                return <WebsiteGenerator isDark={isDark} setCurrentPage={handleBackToDashboard} />;
            case 'growth-eng':
                return <GrowthEngine isDark={isDark} setCurrentPage={handleBackToDashboard} />;
            default:
                return null;
        }
    };

    if (activeModule) {
        return (
            <div className={`dashboard-wrapper ${isDark ? 'dark-mode' : 'light-mode'}`}>
                {renderActiveModule()}
            </div>
        );
    }

    const analytics = getAnalytics();

    return (
        <div className={`dashboard-wrapper ${isDark ? 'dark-mode' : 'light-mode'}`}>
            <div className="background-blob blob-1"></div>
            <div className="background-blob blob-2"></div>
            <div className="background-blob blob-3"></div>

            {/* User Profile Avatar */}
            <div className="user-profile-container" ref={dropdownRef}>
                <div
                    className="user-avatar"
                    onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                >
                    <User className="avatar-icon" size={20} />
                </div>

                {showProfileDropdown && (
                    <div className="profile-dropdown enhanced">
                        <div className="profile-header">
                            <div className="profile-avatar-large">
                                <User size={40} />
                            </div>
                            <div className="profile-name-group">
                                <h3 className="profile-name">{userName || 'User'}</h3>
                                <span className="user-tier-badge">EARLY ADOPTER</span>
                            </div>
                        </div>

                        {/* Profile Tabs */}
                        <div className="profile-tabs">
                            <button
                                className={`profile-tab ${profileTab === 'overview' ? 'active' : ''}`}
                                onClick={() => setProfileTab('overview')}
                            >
                                <BarChart3 size={16} /> Overview
                            </button>

                            <button
                                className={`profile-tab ${profileTab === 'activity' ? 'active' : ''}`}
                                onClick={() => setProfileTab('activity')}
                            >
                                <Activity size={16} /> Activity
                            </button>
                        </div>

                        {/* Overview Tab */}
                        {profileTab === 'overview' && (
                            <div className="profile-tab-content">
                                <div className="profile-info">
                                    <div className="profile-item">
                                        <span className="profile-label">Email:</span>
                                        <span className="profile-value">
                                            {userProfile?.email || localStorage.getItem('userEmail') || 'N/A'}
                                        </span>
                                    </div>
                                    <div className="profile-item">
                                        <span className="profile-label">Member Since:</span>
                                        <span className="profile-value">
                                            {formatDate(userProfile?.created_at)}
                                        </span>
                                    </div>
                                </div>

                                <div className="analytics-quick">
                                    <div className="analytics-stat">
                                        <Sparkles className="stat-icon" size={20} />
                                        <div className="stat-info">
                                            <span className="stat-value">{analytics.totalStrategies}</span>
                                            <span className="stat-label">Strategies Generated</span>
                                        </div>
                                    </div>

                                    <div className="storage-indicator">
                                        <div className="storage-header">
                                            <span className="storage-label">Storage Used</span>
                                            <span className="storage-percent">{Math.round(analytics.storageUsed)}%</span>
                                        </div>
                                        <div className="storage-bar">
                                            <div
                                                className="storage-fill"
                                                style={{ width: `${analytics.storageUsed}%` }}
                                            ></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}


                        {/* Activity Tab */}
                        {profileTab === 'activity' && (
                            <div className="profile-tab-content">
                                <div className="module-usage-section">
                                    <h4 className="usage-title">Module Usage</h4>
                                    {Object.keys(activityLogs).length > 0 ? (
                                        <div className="usage-bars">
                                            {Object.entries(activityLogs).map(([module, log]) => {
                                                const moduleNames = {
                                                    'optimizer': 'Smart Visibility',
                                                    'logo-gen': 'Logo Co-Pilot',
                                                    'camp-org': 'Campaign Organizer',
                                                    'website-gen': 'Website Generator',
                                                    'growth-eng': 'Growth Engine'
                                                };
                                                return (
                                                    <div key={module} className="usage-bar-item">
                                                        <div className="usage-bar-header">
                                                            <span className="usage-module-name">
                                                                {moduleNames[module] || module}
                                                            </span>
                                                            <span className="usage-date">
                                                                {formatDate(log.timestamp)}
                                                            </span>
                                                        </div>
                                                        <div className="usage-bar">
                                                            <div className="usage-bar-fill" style={{ width: '100%' }}></div>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    ) : (
                                        <p className="no-activity">No activity yet. Start using modules!</p>
                                    )}
                                </div>

                                <div className="recent-exports-section">
                                    <h4 className="exports-title">Recent Exports</h4>
                                    {Object.entries(activityLogs).slice(0, 3).map(([module, log]) => (
                                        <div key={module} className="export-item">
                                            <FileText className="export-icon" size={16} />
                                            <div className="export-info">
                                                <span className="export-name">{log.summary_text}</span>
                                                <span className="export-date">{formatDate(log.timestamp)}</span>
                                            </div>
                                        </div>
                                    ))}
                                    {Object.keys(activityLogs).length === 0 && (
                                        <p className="no-exports">No exports yet</p>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Header Section */}
            <div className="dashboard-header">
                <div className="welcome-badge">
                    <Hand className="badge-icon" size={16} />
                    <span>Welcome back</span>
                </div>
                <h1 className="dashboard-title">
                    Hello, {userName}
                </h1>
                <p className="dashboard-subtitle">
                    Choose a tool to elevate your business
                </p>
            </div>

            {/* Modules Grid - Grape Layout */}
            <div className="dashboard-modules">
                {/* Row 1: Top 3 Cards */}
                <div className="modules-row top-row">
                    <div className="module-card" onClick={() => handleModuleClick('optimizer')}>
                        <div className="module-icon-wrapper">
                            <BarChart3 className="module-icon" size={32} />
                            <div className="card-shine"></div>
                        </div>
                        <h3 className="module-title">Smart Visibility Optimizer</h3>
                        <p className="module-description">Rank higher, get found faster.</p>
                        <div className="module-badge">Dominate</div>
                    </div>

                    <div className="module-card featured" onClick={() => handleModuleClick('logo-gen')}>
                        <div className="module-icon-wrapper">
                            <Palette className="module-icon" size={32} />
                            <div className="card-shine"></div>
                        </div>
                        <h3 className="module-title">Logo Co-Pilot</h3>
                        <p className="module-description">Instant logos, infinite brand possibilities.</p>
                        <div className="module-badge">Visual Identity</div>
                    </div>

                    <div className="module-card" onClick={() => handleModuleClick('website-gen')}>
                        <div className="module-icon-wrapper">
                            <Globe className="module-icon" size={32} />
                            <div className="card-shine"></div>
                        </div>
                        <h3 className="module-title">Website Generator</h3>
                        <p className="module-description">Your digital storefront, automated instantly.</p>
                        <div className="module-badge">Presence</div>
                    </div>
                </div>

                {/* Row 2: Bottom 2 Cards (Staggered) */}
                <div className="modules-row bottom-row">
                    <div className="module-card" onClick={() => handleModuleClick('growth-eng')}>
                        <div className="module-icon-wrapper">
                            <Trophy className="module-icon" size={32} />
                            <div className="card-shine"></div>
                        </div>
                        <h3 className="module-title">Growth Engine</h3>
                        <p className="module-description">Data-driven strategies for rapid scaling.</p>
                        <div className="module-badge">Accelerate</div>
                    </div>

                    <div className="module-card" onClick={() => handleModuleClick('camp-org')}>
                        <div className="module-icon-wrapper">
                            <Megaphone className="module-icon" size={32} />
                            <div className="card-shine"></div>
                        </div>
                        <h3 className="module-title">Campaign Organizer</h3>
                        <p className="module-description">Simplify workflows, maximize campaign impact.</p>
                        <div className="module-badge">Harmony</div>
                    </div>
                </div>
            </div>

            {/* Logout Button */}
            <div className="dashboard-footer">
                <button className="logout-btn" onClick={onLogout}>
                    <LogOut size={18} />
                    <span>Sign Out</span>
                    <span className="btn-glow"></span>
                </button>
            </div>
        </div>
    );
};

export default Dashboard;