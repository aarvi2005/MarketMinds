import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Instagram,
    Linkedin,
    Globe,

    Download,
    ChevronLeft,
    ChevronRight,
    Target,
    TrendingUp,
    MousePointer,
    Layout,
    Rocket,
    DollarSign,
    Sparkles,
    Calendar as CalendarIcon
} from 'lucide-react';
import './CampaignOrganizer.css';

const CampaignOrganizer = ({ isDark = false, setCurrentPage }) => {
    // Phase 1: Form State
    const [campaignGoal, setCampaignGoal] = useState('awareness');
    const [selectedPlatforms, setSelectedPlatforms] = useState([]);

    // Phase 2: Suggestions State
    const [suggestions, setSuggestions] = useState([]);
    const [showSuggestions, setShowSuggestions] = useState(false);

    // Phase 3: Calendar State
    const [scheduledCampaigns, setScheduledCampaigns] = useState([]);
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);

    // Phase 4: Export State
    const [isExporting, setIsExporting] = useState(false);

    // Platform Options
    const platforms = [
        { id: 'instagram', name: 'Instagram', icon: Instagram, color: '#E4405F' },
        { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: '#0A66C2' },
        { id: 'blog', name: 'Blog', icon: Globe, color: '#667eea' },
        { id: 'twitter', name: 'Twitter', icon: TrendingUp, color: '#1DA1F2' }
    ];

    // Goal Options
    const goals = [
        { id: 'awareness', name: 'Brand Awareness', icon: <Target size={24} />, description: 'Build recognition' },
        { id: 'traffic', name: 'Drive Traffic', icon: <Rocket size={24} />, description: 'Increase website visits' },
        { id: 'conversion', name: 'Conversions', icon: <DollarSign size={24} />, description: 'Generate leads/sales' }
    ];

    // Toggle Platform Selection
    const togglePlatform = (platformId) => {
        setSelectedPlatforms(prev =>
            prev.includes(platformId)
                ? prev.filter(p => p !== platformId)
                : [...prev, platformId]
        );
    };

    // Generate AI Suggestions
    const generateSuggestions = () => {
        if (selectedPlatforms.length === 0) {
            alert('Please select at least one platform');
            return;
        }

        // AI-generated campaign suggestions based on goal and platforms
        const campaignTemplates = {
            awareness: [
                {
                    title: 'Brand Story Series',
                    caption: 'Share your journey: "Behind the scenes of [Your Brand]". Authentic storytelling builds trust.',
                    platform: selectedPlatforms[0]
                },
                {
                    title: 'Industry Expert Spotlight',
                    caption: 'Feature thought leaders in your space. Tag them for massive reach!',
                    platform: selectedPlatforms[selectedPlatforms.length > 1 ? 1 : 0]
                },
                {
                    title: 'User-Generated Content',
                    caption: 'Repost customer success stories. Nothing sells better than happy clients!',
                    platform: selectedPlatforms[selectedPlatforms.length > 2 ? 2 : 0]
                }
            ],
            traffic: [
                {
                    title: 'Free Resource Drop',
                    caption: 'FREE Download: [Resource Name] - Click link in bio to grab yours now!',
                    platform: selectedPlatforms[0]
                },
                {
                    title: 'Limited-Time Offer',
                    caption: '48-Hour Flash Sale! Up to 50% OFF - Don\'t miss out! Link in bio',
                    platform: selectedPlatforms[selectedPlatforms.length > 1 ? 1 : 0]
                },
                {
                    title: 'Webinar Registration',
                    caption: 'Join our LIVE masterclass: [Topic]. Register now → [link]',
                    platform: selectedPlatforms[selectedPlatforms.length > 2 ? 2 : 0]
                }
            ],
            conversion: [
                {
                    title: 'Product Launch Teaser',
                    caption: 'Something BIG is coming... Drop a like if you want early access!',
                    platform: selectedPlatforms[0]
                },
                {
                    title: 'Social Proof Campaign',
                    caption: '"This changed my business!" - [Client Name]. See results → [link]',
                    platform: selectedPlatforms[selectedPlatforms.length > 1 ? 1 : 0]
                },
                {
                    title: 'Scarcity-Driven CTA',
                    caption: 'Only 5 spots left! Secure your place before it\'s too late. [CTA]',
                    platform: selectedPlatforms[selectedPlatforms.length > 2 ? 2 : 0]
                }
            ]
        };

        const generated = campaignTemplates[campaignGoal].map((template, index) => ({
            id: `suggestion-${Date.now()}-${index}`,
            ...template
        }));

        setSuggestions(generated);
        setShowSuggestions(true);

        // Scroll to suggestions
        setTimeout(() => {
            document.getElementById('suggestions-section')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    // Add Campaign to Calendar
    const addToCalendar = (suggestion, date = null) => {
        const targetDate = date || selectedDate;

        if (!targetDate) {
            alert('Please select a date on the calendar first');
            return;
        }

        const newCampaign = {
            id: `campaign-${Date.now()}`,
            title: suggestion.title,
            caption: suggestion.caption,
            platform: suggestion.platform,
            date: targetDate,
            status: 'planned' // planned, in-progress, completed
        };

        setScheduledCampaigns(prev => [...prev, newCampaign]);
        setSelectedDate(null);
    };

    // Calendar Functions
    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const daysInMonth = lastDay.getDate();
        const startingDayOfWeek = firstDay.getDay();

        return { daysInMonth, startingDayOfWeek };
    };

    const getCampaignsForDate = (day) => {
        const dateStr = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            day
        ).toDateString();

        return scheduledCampaigns.filter(
            campaign => campaign.date.toDateString() === dateStr
        );
    };

    const changeMonth = (direction) => {
        setCurrentMonth(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(prev.getMonth() + direction);
            return newDate;
        });
    };

    const selectDate = (day) => {
        const date = new Date(
            currentMonth.getFullYear(),
            currentMonth.getMonth(),
            day
        );
        setSelectedDate(date);
    };

    // Export to PDF (stub)
    const exportToPDF = () => {
        setIsExporting(true);
        console.log('Exporting to PDF...');
        console.log('Scheduled Campaigns:', scheduledCampaigns);

        setTimeout(() => {
            setIsExporting(false);
            alert('PDF Export feature coming soon!');
        }, 2000);
    };

    // Render Calendar Grid
    const renderCalendar = () => {
        const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);
        const days = [];
        const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

        // Empty cells for alignment
        for (let i = 0; i < startingDayOfWeek; i++) {
            days.push(<div key={`empty-${i}`} className="calendar-day empty"></div>);
        }

        // Actual days
        for (let day = 1; day <= daysInMonth; day++) {
            const campaigns = getCampaignsForDate(day);
            const dateObj = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            const isSelected = selectedDate && selectedDate.toDateString() === dateObj.toDateString();
            const isToday = new Date().toDateString() === dateObj.toDateString();

            days.push(
                <div
                    key={day}
                    className={`calendar-day ${isSelected ? 'selected' : ''} ${isToday ? 'today' : ''} ${campaigns.length > 0 ? 'has-campaigns' : ''}`}
                    onClick={() => selectDate(day)}
                >
                    <span className="day-number">{day}</span>
                    <div className="day-campaigns">
                        {campaigns.map(campaign => {
                            const platform = platforms.find(p => p.id === campaign.platform);
                            const Icon = platform?.icon || CalendarIcon;
                            return (
                                <div
                                    key={campaign.id}
                                    className={`campaign-indicator status-${campaign.status}`}
                                    title={campaign.title}
                                >
                                    <Icon size={12} />
                                </div>
                            );
                        })}
                    </div>
                </div>
            );
        }

        return (
            <>
                <div className="calendar-weekdays">
                    {weekDays.map(day => (
                        <div key={day} className="weekday-label">{day}</div>
                    ))}
                </div>
                <div className="calendar-grid">
                    {days}
                </div>
            </>
        );
    };

    return (
        <div className={`campaign-organizer ${isDark ? 'dark-mode' : 'light-mode'}`}>
            <button className="back-button" onClick={() => setCurrentPage('dashboard')}>
                ← Back to Dashboard
            </button>

            {/* PHASE 1: SETUP & GOAL SELECTION */}
            <motion.div
                className="organizer-hero"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
                <div className="hero-badge">
                    <Layout className="badge-icon" size={16} />
                    <span>Mission Control</span>
                </div>
                <h1 className="organizer-title">Campaign Organizer</h1>
                <p className="organizer-subtitle">
                    Strategic planning meets AI-powered content suggestions
                </p>
            </motion.div>

            <motion.div
                className="setup-section"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
            >
                <div className="setup-container">
                    {/* Goal Selection */}
                    <div className="setup-block">
                        <h3 className="block-title">
                            <Target size={20} />
                            Campaign Goal
                        </h3>
                        <div className="goal-grid">
                            {goals.map(goal => (
                                <div
                                    key={goal.id}
                                    className={`goal-card ${campaignGoal === goal.id ? 'active' : ''}`}
                                    onClick={() => setCampaignGoal(goal.id)}
                                >
                                    <div className="goal-icon">{goal.icon}</div>
                                    <h4>{goal.name}</h4>
                                    <p>{goal.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Platform Selection */}
                    <div className="setup-block">
                        <h3 className="block-title">
                            <MousePointer size={20} />
                            Target Platforms
                        </h3>
                        <div className="platform-grid">
                            {platforms.map(platform => {
                                const Icon = platform.icon;
                                const isSelected = selectedPlatforms.includes(platform.id);

                                return (
                                    <div
                                        key={platform.id}
                                        className={`platform-card ${isSelected ? 'active' : ''}`}
                                        onClick={() => togglePlatform(platform.id)}
                                    >
                                        <Icon size={24} style={{ color: platform.color }} />
                                        <span>{platform.name}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <button className="plan-campaign-btn" onClick={generateSuggestions}>
                        <Sparkles size={16} />
                        <span>Plan Campaign</span>
                    </button>
                </div>
            </motion.div>

            {/* PHASE 2: AI SUGGESTION ENGINE */}
            {showSuggestions && (
                <motion.div
                    className="suggestions-section"
                    id="suggestions-section"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">AI Campaign Suggestions</h2>
                    <p className="section-subtitle">Click a card to assign it to a date on the calendar</p>

                    <div className="suggestions-grid">
                        {suggestions.map((suggestion, index) => {
                            const platform = platforms.find(p => p.id === suggestion.platform);
                            const Icon = platform?.icon || CalendarIcon;

                            return (
                                <motion.div
                                    key={suggestion.id}
                                    className="suggestion-card"
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <div className="suggestion-header">
                                        <Icon size={28} style={{ color: platform?.color }} />
                                        <span className="platform-badge">{platform?.name}</span>
                                    </div>
                                    <h3 className="suggestion-title">{suggestion.title}</h3>
                                    <p className="suggestion-caption">{suggestion.caption}</p>
                                    <button
                                        className="drag-to-calendar-btn"
                                        onClick={() => addToCalendar(suggestion)}
                                    >
                                        <CalendarIcon size={16} />
                                        <span>Add to Calendar</span>
                                    </button>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>
            )}

            {/* PHASE 3: INTERACTIVE PLANNING CALENDAR */}
            <motion.div
                className="calendar-section"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
            >
                <div className="calendar-header">
                    <h2 className="section-title">Content Calendar</h2>
                    <div className="calendar-controls">
                        <button className="month-nav-btn" onClick={() => changeMonth(-1)}>
                            <ChevronLeft size={20} />
                        </button>
                        <span className="current-month">
                            {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                        </span>
                        <button className="month-nav-btn" onClick={() => changeMonth(1)}>
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>

                <div className="status-legend">
                    <div className="legend-item">
                        <div className="legend-dot status-planned"></div>
                        <span>Planned</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-dot status-in-progress"></div>
                        <span>In Progress</span>
                    </div>
                    <div className="legend-item">
                        <div className="legend-dot status-completed"></div>
                        <span>Completed</span>
                    </div>
                </div>

                <div className="calendar-container">
                    {renderCalendar()}
                </div>

                {selectedDate && (
                    <div className="selected-date-info">
                        <CalendarIcon size={16} />
                        <span>Selected: {selectedDate.toLocaleDateString('en-US', {
                            weekday: 'long',
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}</span>
                    </div>
                )}
            </motion.div>

            {/* PHASE 4: EXPORT FUNCTIONALITY */}
            {scheduledCampaigns.length > 0 && (
                <motion.div
                    className="export-section"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <button
                        className="export-pdf-btn"
                        onClick={exportToPDF}
                        disabled={isExporting}
                    >
                        {isExporting ? (
                            <>
                                <span className="spinner"></span>
                                <span>Exporting...</span>
                            </>
                        ) : (
                            <>
                                <Download size={20} />
                                <span>Download Strategy PDF</span>
                            </>
                        )}
                    </button>
                </motion.div>
            )}
        </div>
    );
};

export default CampaignOrganizer;