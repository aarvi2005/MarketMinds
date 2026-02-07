import React, { useState, useRef } from 'react';
import {
    ArrowLeft, AlertTriangle, Sparkles, Lightbulb, Key, Target,
    Hash, Zap, TrendingUp, TrendingDown, Minus, Music,
    FileText, RefreshCcw, Copy, Check
} from 'lucide-react';
import './SmartVisibilityOptimizer.css';

const SmartVisibilityOptimizer = ({ isDark = false, setCurrentPage }) => {
    console.log("SmartVisibilityOptimizer LOADED");

    const [formData, setFormData] = useState({
        businessType: '',
        targetAudience: '',
        products: '',
        uniqueValue: '',
    });
    const [results, setResults] = useState(null);
    const [loading, setLoading] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const [error, setError] = useState(null);
    const [copiedCard, setCopiedCard] = useState(null);
    const resultsRef = useRef(null);

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        setError(null);
    };

    const copyToClipboard = (text, cardName) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedCard(cardName);
            setTimeout(() => setCopiedCard(null), 2000);
        });
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        setLoading(true);
        setShowResults(false);
        setError(null);

        try {
            const userEmail = localStorage.getItem('userEmail');

            const response = await fetch('http://127.0.0.1:5000/api/generate-seo', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    user_email: userEmail // Send email for activity logging
                }),
            });

            if (!response.ok) throw new Error('Backend failed');

            const data = await response.json();
            setResults(data);
            setShowResults(true);

            setTimeout(() => {
                resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 200);

        } catch (error) {
            console.error("AI Error:", error);
            setError("Make sure your Python app.py is running on port 5000!");
        } finally {
            setLoading(false);
        }
    };

    const getDifficultyColor = (difficulty) => {
        if (difficulty <= 30) return isDark ? '#10b981' : '#059669';
        if (difficulty <= 60) return isDark ? '#f59e0b' : '#d97706';
        return isDark ? '#ef4444' : '#dc2626';
    };

    const getVolumeColor = (volume) => {
        const colors = {
            'High': isDark ? '#8b5cf6' : '#7c3aed',
            'Medium': isDark ? '#3b82f6' : '#2563eb',
            'Low': isDark ? '#6b7280' : '#4b5563'
        };
        return colors[volume] || colors['Medium'];
    };

    const getEngagementBadgeColor = (level) => {
        const colors = {
            'Viral': 'linear-gradient(135deg, #ec4899, #f472b6)',
            'High': 'linear-gradient(135deg, #8b5cf6, #a78bfa)',
            'Medium': 'linear-gradient(135deg, #3b82f6, #60a5fa)'
        };
        return colors[level] || colors['Medium'];
    };

    return (
        <div className={`optimizer-wrapper ${isDark ? 'dark-mode' : 'light-mode'}`}>
            <button className="back-to-dashboard" onClick={() => setCurrentPage('dashboard')}>
                <ArrowLeft size={18} />
                <span>Back to Dashboard</span>
            </button>

            <div className="optimizer-hero">
                <div className="hero-content">
                    <h1 className="optimizer-title">Smart Visibility Optimizer</h1>
                    <p className="optimizer-subtitle">
                        Data-driven SEO insights with professional analytics
                    </p>
                </div>
            </div>

            <div className="optimizer-container">
                <form className="optimizer-form" onSubmit={handleSearch}>
                    <div className="form-group">
                        <label className="input-label">Business Type</label>
                        <input
                            name="businessType"
                            className="styled-input"
                            placeholder="e.g. Local Coffee Shop, Freelance Designer"
                            onChange={handleInputChange}
                            value={formData.businessType}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Target Customers</label>
                        <input
                            name="targetAudience"
                            className="styled-input"
                            placeholder="e.g. College students, Small business owners"
                            onChange={handleInputChange}
                            value={formData.targetAudience}
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">Key Products / Services</label>
                        <textarea
                            name="products"
                            className="styled-textarea"
                            placeholder="What are you selling?"
                            onChange={handleInputChange}
                            value={formData.products}
                            rows="4"
                        />
                    </div>

                    <div className="form-group">
                        <label className="input-label">What makes your business unique?</label>
                        <input
                            name="uniqueValue"
                            className="styled-input"
                            placeholder="e.g. Organic ingredients, 24/7 support"
                            onChange={handleInputChange}
                            value={formData.uniqueValue}
                        />
                    </div>

                    {error && (
                        <div className="error-message">
                            <AlertTriangle size={18} />
                            <span>{error}</span>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="generate-btn"
                        disabled={loading}
                    >
                        {loading ? (
                            <>
                                <RefreshCcw className="spinner" size={18} />
                                <span>Analyzing with AI...</span>
                            </>
                        ) : (
                            <span>Generate SEO Strategy</span>
                        )}
                        <span className="btn-glow"></span>
                    </button>
                </form>
            </div>

            {results && results.isLiteMode && (
                <div className="lite-mode-notice">
                    <Lightbulb className="lite-icon" size={20} />
                    <div className="lite-text">
                        <strong>Lite Mode Active:</strong> We've generated a structural SEO checklist based on industry best practices for your business category.
                    </div>
                </div>
            )}

            {showResults && results && (
                <div className="results-section" ref={resultsRef}>
                    <div className="results-header">
                        <h2 className="results-main-title">
                            Professional Analytics Report
                        </h2>
                        <p className="results-subtitle">
                            Data-driven insights for: <strong>{formData.businessType}</strong>
                        </p>
                    </div>

                    <div className="results-grid">
                        {/* Keyword Analysis Card */}
                        <div className="result-card keyword-card">
                            <div className="card-header-pro">
                                <div className="header-left">
                                    <Key className="card-icon" size={20} />
                                    <h3>Keyword Analysis</h3>
                                </div>
                                <button
                                    className="copy-btn"
                                    onClick={() => copyToClipboard(
                                        results.keywordAnalysis?.map(k => `${k.keyword} - Volume: ${k.searchVolume}, Difficulty: ${k.difficulty}`).join('\n'),
                                        'keywords'
                                    )}
                                >
                                    {copiedCard === 'keywords' ? (
                                        <><Check size={14} /> <span>Copied</span></>
                                    ) : (
                                        <><Copy size={14} /> <span>Copy</span></>
                                    )}
                                </button>
                            </div>
                            <div className="card-content">
                                <div className="keyword-list">
                                    {results.keywordAnalysis?.map((kw, i) => (
                                        <div key={i} className="keyword-item">
                                            <div className="keyword-info">
                                                <div className="keyword-header">
                                                    <span className="keyword-name">{kw.keyword}</span>
                                                    <span className="trend-icon">
                                                        {kw.trend === 'up' ? <TrendingUp size={16} /> : kw.trend === 'down' ? <TrendingDown size={16} /> : <Minus size={16} />}
                                                    </span>
                                                </div>
                                                <div className="keyword-metrics">
                                                    <span
                                                        className="volume-badge"
                                                        style={{ background: getVolumeColor(kw.searchVolume) }}
                                                    >
                                                        {kw.searchVolume} Volume
                                                    </span>
                                                    <span className="difficulty-label">
                                                        Difficulty: {kw.difficulty}%
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="difficulty-bar">
                                                <div
                                                    className="difficulty-fill"
                                                    style={{
                                                        width: `${kw.difficulty}%`,
                                                        background: getDifficultyColor(kw.difficulty)
                                                    }}
                                                ></div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Competitor Insights Card */}
                        <div className="result-card competitor-card">
                            <div className="card-header-pro">
                                <div className="header-left">
                                    <Target className="card-icon" size={20} />
                                    <h3>Competitor Insights</h3>
                                </div>
                                <button
                                    className="copy-btn"
                                    onClick={() => copyToClipboard(
                                        results.competitorInsights?.map(c => `${c.keyword} - ${c.winningFormat} - ${c.trendingAudio}`).join('\n'),
                                        'competitors'
                                    )}
                                >
                                    {copiedCard === 'competitors' ? (
                                        <><Check size={14} /> <span>Copied</span></>
                                    ) : (
                                        <><Copy size={14} /> <span>Copy</span></>
                                    )}
                                </button>
                            </div>
                            <div className="card-content">
                                <div className="competitor-list">
                                    {results.competitorInsights?.map((comp, i) => (
                                        <div key={i} className="competitor-item">
                                            <div className="competitor-header">
                                                <span className="competitor-keyword">{comp.keyword}</span>
                                                <span className={`trend-badge ${comp.trend}`}>
                                                    {comp.trend === 'up' ? <><TrendingUp size={14} /> <span>Trending Up</span></> : <><TrendingDown size={14} /> <span>Trending Down</span></>}
                                                </span>
                                            </div>
                                            <div className="competitor-details">
                                                <div className="detail-item">
                                                    <span className="detail-label">Winning Format:</span>
                                                    <span className="detail-value format-badge">{comp.winningFormat}</span>
                                                </div>
                                                <div className="detail-item">
                                                    <span className="detail-label">Trending Audio:</span>
                                                    <span className="detail-value audio-badge"><Music size={14} /> {comp.trendingAudio}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Hashtag Strategy Card */}
                        <div className="result-card hashtag-card">
                            <div className="card-header-pro">
                                <div className="header-left">
                                    <Hash className="card-icon" size={20} />
                                    <h3>Hashtag Strategy</h3>
                                </div>
                                <button
                                    className="copy-btn"
                                    onClick={() => {
                                        const allTags = [
                                            ...results.hashtagStrategy?.niche?.map(h => h.tag) || [],
                                            ...results.hashtagStrategy?.medium?.map(h => h.tag) || [],
                                            ...results.hashtagStrategy?.viral?.map(h => h.tag) || []
                                        ];
                                        copyToClipboard(allTags.join(' '), 'hashtags');
                                    }}
                                >
                                    {copiedCard === 'hashtags' ? (
                                        <><Check size={14} /> <span>Copied</span></>
                                    ) : (
                                        <><Copy size={14} /> <span>Copy</span></>
                                    )}
                                </button>
                            </div>
                            <div className="card-content">
                                <div className="hashtag-category">
                                    <div className="category-header">
                                        <span className="category-badge niche"><Target size={12} /> Niche</span>
                                        <span className="category-desc">Highly targeted audience</span>
                                    </div>
                                    <div className="hashtag-pills">
                                        {results.hashtagStrategy?.niche?.map((tag, i) => (
                                            <div key={i} className="hashtag-pill-pro niche">
                                                <span className="tag-name">{tag.tag}</span>
                                                <span className="tag-posts">{tag.posts}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="hashtag-category">
                                    <div className="category-header">
                                        <span className="category-badge medium">📊 Medium</span>
                                        <span className="category-desc">Balanced reach & engagement</span>
                                    </div>
                                    <div className="hashtag-pills">
                                        {results.hashtagStrategy?.medium?.map((tag, i) => (
                                            <div key={i} className="hashtag-pill-pro medium">
                                                <span className="tag-name">{tag.tag}</span>
                                                <span className="tag-posts">{tag.posts}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="hashtag-category">
                                    <div className="category-header">
                                        <span className="category-badge viral">🚀 Viral</span>
                                        <span className="category-desc">Maximum exposure potential</span>
                                    </div>
                                    <div className="hashtag-pills">
                                        {results.hashtagStrategy?.viral?.map((tag, i) => (
                                            <div key={i} className="hashtag-pill-pro viral">
                                                <span className="tag-name">{tag.tag}</span>
                                                <span className="tag-posts">{tag.posts}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Content Hooks Card */}
                        <div className="result-card hooks-card">
                            <div className="card-header-pro">
                                <div className="header-left">
                                    <Zap className="card-icon" size={20} />
                                    <h3>Content Hooks</h3>
                                </div>
                                <button
                                    className="copy-btn"
                                    onClick={() => copyToClipboard(
                                        results.contentHooks?.hooks?.join('\n'),
                                        'hooks'
                                    )}
                                >
                                    {copiedCard === 'hooks' ? (
                                        <><Check size={14} /> <span>Copied</span></>
                                    ) : (
                                        <><Copy size={14} /> <span>Copy</span></>
                                    )}
                                </button>
                            </div>
                            <div className="card-content">
                                <div
                                    className="engagement-badge"
                                    style={{ background: getEngagementBadgeColor(results.contentHooks?.predictedEngagement) }}
                                >
                                    <Sparkles size={16} />
                                    <span>Predicted: {results.contentHooks?.predictedEngagement} Engagement</span>
                                </div>
                                <div className="hooks-list">
                                    <h4 className="hooks-subtitle">Scroll-Stopping Hooks:</h4>
                                    {results.contentHooks?.hooks?.map((hook, i) => (
                                        <div key={i} className="hook-item">
                                            <span className="hook-number">{i + 1}</span>
                                            <span className="hook-text">{hook}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="results-footer">
                        <button className="action-btn" onClick={() => window.print()}>
                            <FileText size={18} />
                            <span>Export Report</span>
                        </button>
                        <button
                            className="action-btn secondary"
                            onClick={() => {
                                setShowResults(false);
                                setResults(null);
                                setFormData({ businessType: '', targetAudience: '', products: '', uniqueValue: '' });
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                        >
                            <RefreshCcw size={18} />
                            <span>New Analysis</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SmartVisibilityOptimizer;