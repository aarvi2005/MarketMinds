import React, { useState, useMemo, useRef } from 'react'; // Added useRef here
import { Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
} from 'chart.js';
import { BarChart3, DollarSign, TrendingUp, Zap, FileText, Image, ArrowLeft } from 'lucide-react';
import './GrowthEngine.css';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const GrowthEngine = ({ isDark = true, setCurrentPage }) => {
    // Refs for capturing specific parts of the UI
    const reportRef = useRef(null);
    const chartRef = useRef(null);

    const [inputs, setInputs] = useState({
        currentRevenue: 100000,
        averageOrderValue: 2500,
        targetGrowth: 15,
        retentionRate: 85,
        adSpend: 50000,
        festivalMode: false
    });

    const handleInputChange = (field, value) => {
        setInputs(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
    };

    const handleToggleFestival = () => {
        setInputs(prev => ({ ...prev, festivalMode: !prev.festivalMode }));
    };

    // Core Calculation Engine (Unchanged logic)
    const projections = useMemo(() => {
        const { currentRevenue, targetGrowth, retentionRate, festivalMode, adSpend } = inputs;

        const conservative = [];
        const expected = [];
        const aggressive = [];

        const conservativeRate = (targetGrowth * 0.6) / 100;
        const expectedRate = targetGrowth / 100;
        const aggressiveRate = (targetGrowth * 1.4) / 100;
        const churnRate = (100 - retentionRate) / 100;

        for (let month = 0; month < 12; month++) {
            const conservativeValue = currentRevenue * Math.pow(1 + conservativeRate - churnRate * 0.5, month);
            const expectedValue = currentRevenue * Math.pow(1 + expectedRate - churnRate * 0.5, month);
            const aggressiveValue = currentRevenue * Math.pow(1 + aggressiveRate - churnRate * 0.5, month);

            const festivalBoost = festivalMode && (month === 9 || month === 10) ? 1.4 : 1;

            conservative.push(Math.round(conservativeValue * festivalBoost));
            expected.push(Math.round(expectedValue * festivalBoost));
            aggressive.push(Math.round(aggressiveValue * festivalBoost));
        }

        const annualExpected = expected.reduce((sum, val) => sum + val, 0);
        const annualConservative = conservative.reduce((sum, val) => sum + val, 0);
        const annualAggressive = aggressive.reduce((sum, val) => sum + val, 0);

        const totalGrowth = annualExpected - (currentRevenue * 12);
        const breakEvenMonth = expected.findIndex((rev, idx) => {
            const cumulativeGrowth = expected.slice(0, idx + 1).reduce((sum, val) => sum + val, 0) - (currentRevenue * (idx + 1));
            return cumulativeGrowth >= adSpend;
        });

        const roi = ((totalGrowth - adSpend) / adSpend) * 100;
        let efficiencyScore = 'Poor';
        if (roi > 100) efficiencyScore = 'Excellent';
        else if (roi > 50) efficiencyScore = 'Good';
        else if (roi > 0) efficiencyScore = 'Fair';

        return {
            conservative,
            expected,
            aggressive,
            annualExpected,
            annualConservative,
            annualAggressive,
            breakEvenMonth: breakEvenMonth !== -1 ? breakEvenMonth + 1 : 'N/A',
            efficiencyScore,
            roi: roi.toFixed(1)
        };
    }, [inputs]);

    const chartData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        datasets: [
            {
                label: 'Conservative',
                data: projections.conservative,
                borderColor: '#fbbf24',
                backgroundColor: 'rgba(251, 191, 36, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointRadius: 4,
            },
            {
                label: 'Expected',
                data: projections.expected,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 3,
                tension: 0.4,
                fill: true,
                pointRadius: 5,
            },
            {
                label: 'Aggressive',
                data: projections.aggressive,
                borderColor: '#10b981',
                backgroundColor: 'rgba(16, 185, 129, 0.1)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointRadius: 4,
            }
        ]
    };

    const chartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: { color: '#e2e8f0', font: { size: 12, family: 'Inter, sans-serif', weight: '600' } }
            },
            tooltip: {
                backgroundColor: 'rgba(15, 23, 42, 0.95)',
                callbacks: {
                    label: (context) => `${context.dataset.label}: ₹${context.parsed.y.toLocaleString('en-IN')}`
                }
            }
        },
        scales: {
            y: { ticks: { color: '#94a3b8', callback: (value) => '₹' + (value / 1000) + 'K' }, grid: { color: 'rgba(148, 163, 184, 0.1)' } },
            x: { ticks: { color: '#94a3b8' }, grid: { color: 'rgba(148, 163, 184, 0.1)' } }
        }
    };

    const formatCurrency = (value) => '₹' + value.toLocaleString('en-IN');

    /* --- EXPORT LOGIC --- */

    const exportPDF = async () => {
        if (!reportRef.current) return;
        const canvas = await html2canvas(reportRef.current, {
            scale: 2,
            backgroundColor: isDark ? '#0f172a' : '#ffffff'
        });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const width = pdf.internal.pageSize.getWidth();
        const height = (canvas.height * width) / canvas.width;

        pdf.setFontSize(16);
        pdf.text('Business Growth Engine Report', 14, 15);
        pdf.addImage(imgData, 'PNG', 0, 20, width, height);
        pdf.save('Growth_Report.pdf');
    };

    const exportChartSnapshot = async () => {
        if (!chartRef.current) return;
        const canvas = await html2canvas(chartRef.current, {
            scale: 2,
            backgroundColor: isDark ? '#1e293b' : '#ffffff' // Matches card background
        });
        const link = document.createElement('a');
        link.download = 'Revenue_Projection_Chart.png';
        link.href = canvas.toDataURL('image/png');
        link.click();
    };

    return (
        <div className={`growth-engine ${isDark ? 'dark-mode' : 'light-mode'}`}>
            <button className="back-button" onClick={() => setCurrentPage('dashboard')}>
                <ArrowLeft size={18} />
                <span>Back to Dashboard</span>
            </button>

            <div className="engine-header">
                <h1 className="engine-title">Business Growth Engine</h1>
                <p className="engine-subtitle">Data-Driven ROI & 12-Month Revenue Projections</p>
            </div>

            <div className="engine-grid">
                {/* LEFT COLUMN: CONTROLS */}
                <div className="controls-column">
                    <div className="control-section">
                        <h3 className="section-title">
                            <BarChart3 size={20} /> Control Center
                        </h3>

                        <div className="control-group">
                            <label className="control-label">Current Monthly Revenue <span className="control-value">{formatCurrency(inputs.currentRevenue)}</span></label>
                            <input type="range" min="0" max="1000000" step="5000" value={inputs.currentRevenue} onChange={(e) => handleInputChange('currentRevenue', e.target.value)} className="range-slider" />
                            <input type="number" value={inputs.currentRevenue} onChange={(e) => handleInputChange('currentRevenue', e.target.value)} className="number-input" />
                        </div>

                        <div className="control-group">
                            <label className="control-label">Average Order Value (AOV) <span className="control-value">{formatCurrency(inputs.averageOrderValue)}</span></label>
                            <input type="range" min="100" max="50000" step="100" value={inputs.averageOrderValue} onChange={(e) => handleInputChange('averageOrderValue', e.target.value)} className="range-slider" />
                            <input type="number" value={inputs.averageOrderValue} onChange={(e) => handleInputChange('averageOrderValue', e.target.value)} className="number-input" />
                        </div>

                        <div className="control-group">
                            <label className="control-label">Target Monthly Growth <span className="control-value">{inputs.targetGrowth}%</span></label>
                            <input type="range" min="0" max="100" step="1" value={inputs.targetGrowth} onChange={(e) => handleInputChange('targetGrowth', e.target.value)} className="range-slider growth-slider" />
                            <input type="number" value={inputs.targetGrowth} onChange={(e) => handleInputChange('targetGrowth', e.target.value)} className="number-input" />
                        </div>

                        <div className="control-group">
                            <label className="control-label">Customer Retention Rate <span className="control-value">{inputs.retentionRate}%</span></label>
                            <input type="range" min="0" max="100" step="1" value={inputs.retentionRate} onChange={(e) => handleInputChange('retentionRate', e.target.value)} className="range-slider retention-slider" />
                            <input type="number" value={inputs.retentionRate} onChange={(e) => handleInputChange('retentionRate', e.target.value)} className="number-input" />
                        </div>

                        <div className="control-group">
                            <label className="control-label">Marketing Budget (Monthly) <span className="control-value">{formatCurrency(inputs.adSpend)}</span></label>
                            <input type="range" min="0" max="200000" step="5000" value={inputs.adSpend} onChange={(e) => handleInputChange('adSpend', e.target.value)} className="range-slider" />
                            <input type="number" value={inputs.adSpend} onChange={(e) => handleInputChange('adSpend', e.target.value)} className="number-input" />
                        </div>

                        <div className="control-group">
                            <label className="control-label">Festival Season Impact (Oct-Nov)</label>
                            <div className="toggle-container">
                                <input type="checkbox" id="festival-toggle" checked={inputs.festivalMode} onChange={handleToggleFestival} className="toggle-checkbox" />
                                <label htmlFor="festival-toggle" className="toggle-label">
                                    <span className="toggle-slider"></span>
                                    <span className="toggle-text">{inputs.festivalMode ? 'ON (+40%)' : 'OFF'}</span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>

                {/* RIGHT COLUMN: INSIGHTS (Wrapped with reportRef) */}
                <div className="insights-column" ref={reportRef}>
                    {/* Chart (Wrapped with chartRef) */}
                    <div className="chart-container" ref={chartRef}>
                        <h3 className="chart-title">12-Month Revenue Projection</h3>
                        <div className="chart-wrapper">
                            <Line data={chartData} options={chartOptions} />
                        </div>
                    </div>

                    {/* Milestone Cards */}
                    <div className="milestones-grid">
                        <motion.div className="milestone-card break-even" initial={{ scale: 0.95 }} animate={{ scale: 1 }}>
                            <div className="milestone-icon">
                                <DollarSign size={24} />
                            </div>
                            <div className="milestone-content">
                                <h4 className="milestone-title">Break-Even Point</h4>
                                <p className="milestone-value">{projections.breakEvenMonth !== 'N/A' ? `${projections.breakEvenMonth} Months` : 'Not Achieved'}</p>
                            </div>
                        </motion.div>

                        <motion.div className="milestone-card annual" initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ delay: 0.1 }}>
                            <div className="milestone-icon">
                                <TrendingUp size={24} />
                            </div>
                            <div className="milestone-content">
                                <h4 className="milestone-title">Annual Projection</h4>
                                <p className="milestone-value">{formatCurrency(projections.annualExpected)}</p>
                            </div>
                        </motion.div>

                        <motion.div className={`milestone-card efficiency ${projections.efficiencyScore.toLowerCase()}`} initial={{ scale: 0.95 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }}>
                            <div className="milestone-icon">
                                <Zap size={24} />
                            </div>
                            <div className="milestone-content">
                                <h4 className="milestone-title">Efficiency Score</h4>
                                <p className="milestone-value">{projections.efficiencyScore}</p>
                            </div>
                        </motion.div>
                    </div>

                    {/* Scenario Summary */}
                    <div className="scenario-summary">
                        <h4 className="summary-title">Scenario Comparison</h4>
                        <div className="scenario-bars">
                            <div className="scenario-item">
                                <div className="scenario-label"><span className="scenario-dot conservative"></span>Conservative</div>
                                <div className="scenario-bar"><div className="scenario-fill conservative" style={{ width: `${(projections.annualConservative / projections.annualAggressive) * 100}%` }}></div></div>
                                <span className="scenario-value">{formatCurrency(projections.annualConservative)}</span>
                            </div>
                            <div className="scenario-item">
                                <div className="scenario-label"><span className="scenario-dot expected"></span>Expected</div>
                                <div className="scenario-bar"><div className="scenario-fill expected" style={{ width: `${(projections.annualExpected / projections.annualAggressive) * 100}%` }}></div></div>
                                <span className="scenario-value">{formatCurrency(projections.annualExpected)}</span>
                            </div>
                            <div className="scenario-item">
                                <div className="scenario-label"><span className="scenario-dot aggressive"></span>Aggressive</div>
                                <div className="scenario-bar"><div className="scenario-fill aggressive" style={{ width: '100%' }}></div></div>
                                <span className="scenario-value">{formatCurrency(projections.annualAggressive)}</span>
                            </div>
                        </div>

                        <div className="export-section" style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                            <button className="export-btn" onClick={exportPDF}>
                                <FileText size={16} /> Export Full PDF
                            </button>
                            <button className="export-btn snapshot-btn" onClick={exportChartSnapshot}>
                                <Image size={16} /> Chart Snapshot
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GrowthEngine;