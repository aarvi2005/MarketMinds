import React, { useState, useEffect, useRef } from 'react';
import {
    Palette, Type, Mic, MicOff, Copy, Check, Download,
    Edit3, RefreshCw, Sparkles, Sun, Moon,
    // Industry Icons
    Cpu, Code2, Rocket, Globe, // Tech
    Coffee, Utensils, ChefHat, Pizza, // F&B
    Heart, Activity, Stethoscope, Dumbbell, // Health
    Briefcase, Building2, Landmark, DollarSign, // Business
    Shirt, Gem, Scissors, ShoppingBag, // Fashion
    Home, Key, Construction, PaintBucket, // real estate
    BookOpen, GraduationCap, School, Lightbulb, // Education,
    Leaf, Flower, Trees, Sprout, // Nature
    Music, Clapperboard, Camera, Gamepad2, // Entertainment
    Car, Wrench, Hammer, Truck, // Auto/Construction
    Scale, Gavel, Shield, Lock, // Legal/Security
    Zap, Star, Award, Hexagon, Brain, FastForward, // General/Extras
    Triangle, Circle // Shapes
} from 'lucide-react';
import jsPDF from 'jspdf';
import './LogoCoPilot.css';

const LogoCoPilot = ({ setCurrentPage }) => {
    // Theme State
    const [isDark, setIsDark] = useState(false);

    // Form Data State
    const [formData, setFormData] = useState({
        businessType: '',
        industry: '',
        targetCustomers: '',
        keyProducts: '',
        uniqueness: '',
        theme: '',
        vibe: '',
        primaryColor: '',
        secondaryColor: '',
        typography: ''
    });

    // Generated Content State
    const [suggestedColors, setSuggestedColors] = useState({ primary: [], secondary: [] });
    const [generatedPrompt, setGeneratedPrompt] = useState('');
    const [isPromptGenerated, setIsPromptGenerated] = useState(false);
    const [editablePrompt, setEditablePrompt] = useState('');

    // Logo Visuals State
    const [generatedLogos, setGeneratedLogos] = useState([]);
    const [showVisuals, setShowVisuals] = useState(false);

    // UI State
    const [copied, setCopied] = useState(false);
    const [isGenerating, setIsGenerating] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [isEditing, setIsEditing] = useState(false);

    // Voice Recognition State
    const [isListening, setIsListening] = useState(false);
    const [recognition, setRecognition] = useState(null);
    const [voiceField, setVoiceField] = useState('');
    const textareaRef = useRef(null);

    // Theme Options with Color Palettes
    const themeOptions = {
        modern: {
            name: 'Modern',
            description: 'Clean, contemporary, minimalist',
            primaryColors: ['#2563EB', '#7C3AED', '#0891B2', '#059669', '#DC2626'],
            secondaryColors: ['#60A5FA', '#A78BFA', '#22D3EE', '#34D399', '#F87171']
        },
        luxury: {
            name: 'Luxury',
            description: 'Elegant, premium, sophisticated',
            primaryColors: ['#000000', '#1F2937', '#78350F', '#7C2D12', '#713F12'],
            secondaryColors: ['#D4AF37', '#C0C0C0', '#F59E0B', '#EF4444', '#F97316']
        },
        playful: {
            name: 'Playful',
            description: 'Fun, vibrant, energetic',
            primaryColors: ['#EC4899', '#F59E0B', '#8B5CF6', '#10B981', '#06B6D4'],
            secondaryColors: ['#FBBF24', '#34D399', '#F472B6', '#A78BFA', '#22D3EE']
        },
        professional: {
            name: 'Professional',
            description: 'Corporate, trustworthy, reliable',
            primaryColors: ['#1E40AF', '#0F172A', '#374151', '#1F2937', '#0C4A6E'],
            secondaryColors: ['#3B82F6', '#64748B', '#60A5FA', '#6B7280', '#0EA5E9']
        },
        creative: {
            name: 'Creative',
            description: 'Artistic, bold, expressive',
            primaryColors: ['#DB2777', '#7C3AED', '#DC2626', '#EA580C', '#2563EB'],
            secondaryColors: ['#F97316', '#A855F7', '#F59E0B', '#EC4899', '#8B5CF6']
        },
        natural: {
            name: 'Natural',
            description: 'Organic, earthy, sustainable',
            primaryColors: ['#16A34A', '#65A30D', '#0D9488', '#15803D', '#854D0E'],
            secondaryColors: ['#86EFAC', '#BEF264', '#5EEAD4', '#4ADE80', '#FDE047']
        },
        tech: {
            name: 'Tech',
            description: 'Innovative, digital, futuristic',
            primaryColors: ['#0EA5E9', '#6366F1', '#8B5CF6', '#06B6D4', '#3B82F6'],
            secondaryColors: ['#38BDF8', '#818CF8', '#A78BFA', '#22D3EE', '#60A5FA']
        },
        vintage: {
            name: 'Vintage',
            description: 'Retro, nostalgic, classic',
            primaryColors: ['#92400E', '#991B1B', '#6B21A8', '#1E3A8A', '#064E3B'],
            secondaryColors: ['#FCD34D', '#FCA5A5', '#C084FC', '#93C5FD', '#6EE7B7']
        }
    };

    // Vibe Options
    const vibeOptions = [
        { value: 'bold', label: 'Bold & Confident', description: 'Strong, impactful, commanding' },
        { value: 'minimal', label: 'Minimal & Clean', description: 'Simple, spacious, refined' },
        { value: 'friendly', label: 'Friendly & Approachable', description: 'Warm, welcoming, accessible' },
        { value: 'elegant', label: 'Elegant & Sophisticated', description: 'Graceful, refined, luxurious' },
        { value: 'energetic', label: 'Energetic & Dynamic', description: 'Active, vibrant, lively' },
        { value: 'trustworthy', label: 'Trustworthy & Reliable', description: 'Stable, dependable, secure' },
        { value: 'innovative', label: 'Innovative & Forward', description: 'Progressive, cutting-edge, modern' },
        { value: 'classic', label: 'Classic & Timeless', description: 'Traditional, enduring, established' },
        { value: 'quirky', label: 'Quirky & Unique', description: 'Unconventional, distinctive, creative' },
        { value: 'premium', label: 'Premium & Exclusive', description: 'High-end, prestigious, elite' }
    ];

    // Typography Options
    const typographyOptions = [
        { value: 'serif', label: 'Serif', description: 'Traditional, formal, trustworthy', fonts: 'Playfair Display, Georgia, Times New Roman' },
        { value: 'sans-serif', label: 'Sans-Serif', description: 'Modern, clean, straightforward', fonts: 'Helvetica, Arial, Inter, Roboto' },
        { value: 'modern-sans', label: 'Modern Sans', description: 'Contemporary, minimal, tech-forward', fonts: 'Montserrat, Poppins, Proxima Nova' },
        { value: 'geometric', label: 'Geometric', description: 'Precise, structured, balanced', fonts: 'Futura, Avenir, Gotham, Century Gothic' },
        { value: 'rounded', label: 'Rounded', description: 'Friendly, approachable, soft', fonts: 'Quicksand, Nunito, Varela Round' },
        { value: 'display', label: 'Display', description: 'Bold, attention-grabbing, unique', fonts: 'Bebas Neue, Oswald, Anton' },
        { value: 'script', label: 'Script', description: 'Elegant, personal, creative', fonts: 'Pacifico, Dancing Script, Great Vibes' },
        { value: 'monospace', label: 'Monospace', description: 'Technical, precise, digital', fonts: 'Courier New, Monaco, Consolas' }
    ];

    // Industry Options
    const industryOptions = [
        'Technology & Software', 'Healthcare & Wellness', 'Finance & Banking', 'E-commerce & Retail',
        'Food & Beverage', 'Fashion & Apparel', 'Real Estate', 'Education & Training',
        'Marketing & Advertising', 'Consulting & Professional Services', 'Entertainment & Media',
        'Travel & Hospitality', 'Sports & Fitness', 'Beauty & Cosmetics', 'Automotive',
        'Construction & Architecture', 'Legal Services', 'Non-Profit & Charity', 'Manufacturing',
        'Agriculture', 'Energy & Utilities', 'Telecommunications', 'Interior Design', 'Other'
    ];

    // --- SMART LOGO MAPPINGS ---

    // 1. Icon Mapping (Keyword -> Icon Component)
    const iconLibrary = {
        // Tech
        tech: [Cpu, Code2, Rocket, Globe, Sparkles],
        software: [Code2, Cpu, Globe, Rocket],
        app: [Code2, Briefcase, Rocket],

        // F&B
        food: [Utensils, Pizza, ChefHat, Coffee],
        cafe: [Coffee, Utensils, Sun],
        restaurant: [Utensils, ChefHat, Pizza],
        drink: [Coffee, Utensils],

        // Health
        health: [Heart, Activity, Stethoscope, Leaf],
        wellness: [Leaf, Flower, Heart, Sun],
        fitness: [Dumbbell, Activity, Heart, Zap],
        gym: [Dumbbell, Activity, FastForward],

        // Fashion
        fashion: [Shirt, Gem, Scissors, ShoppingBag],
        clothing: [Shirt, ShoppingBag, Scissors],
        style: [Gem, Sparkles, Palette],

        // Real Estate
        estate: [Home, Key, Building2, Landmark],
        home: [Home, Key, Construction],

        // Education
        education: [BookOpen, GraduationCap, School, Lightbulb],
        learning: [BookOpen, Lightbulb, Brain],

        // Nature/General
        nature: [Leaf, Flower, Trees, Sprout, Sun],
        general: [Sparkles, Star, Zap, Award, Hexagon]
    };

    // 2. Font Mappings (Vibe -> Font Family)
    const fontLibrary = {
        modern: "'Inter', 'Roboto', sans-serif",
        classic: "'Playfair Display', 'Georgia', serif",
        playful: "'Quicksand', 'Comic Neue', sans-serif",
        tech: "'JetBrains Mono', 'Courier New', monospace",
        bold: "'Oswald', 'Impact', sans-serif",
        elegant: "'Cormorant Garamond', serif",
        minimal: "'Montserrat', sans-serif"
    };

    // Initialize Speech Recognition
    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognitionInstance = new SpeechRecognition();
            recognitionInstance.continuous = false;
            recognitionInstance.interimResults = false;
            recognitionInstance.lang = 'en-US';

            recognitionInstance.onresult = (event) => {
                const transcript = event.results[0][0].transcript;

                if (isEditing && voiceField === 'prompt') {
                    setEditablePrompt(prev => prev + ' ' + transcript);
                } else if (voiceField) {
                    setFormData(prev => ({ ...prev, [voiceField]: prev[voiceField] + ' ' + transcript }));
                }

                setIsListening(false);
            };

            recognitionInstance.onerror = () => {
                setIsListening(false);
            };

            recognitionInstance.onend = () => {
                setIsListening(false);
            };

            setRecognition(recognitionInstance);
        }
    }, [isEditing, voiceField]);

    // Update suggested colors when theme changes
    useEffect(() => {
        if (formData.theme && themeOptions[formData.theme]) {
            const theme = themeOptions[formData.theme];
            setSuggestedColors({
                primary: theme.primaryColors,
                secondary: theme.secondaryColors
            });
            // Auto-select first colors if not already selected
            if (!formData.primaryColor) {
                setFormData(prev => ({ ...prev, primaryColor: theme.primaryColors[0] }));
            }
            if (!formData.secondaryColor) {
                setFormData(prev => ({ ...prev, secondaryColor: theme.secondaryColors[0] }));
            }
        }
    }, [formData.theme]);

    // Handle input changes
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Toggle voice input
    const toggleVoice = (field) => {
        if (!recognition) {
            alert('Speech recognition is not supported in your browser. Please use Chrome, Edge, or Safari.');
            return;
        }

        if (isListening) {
            recognition.stop();
            setIsListening(false);
        } else {
            setVoiceField(field);
            recognition.start();
            setIsListening(true);
        }
    };

    // Generate professional logo prompt
    const generatePrompt = () => {
        setIsGenerating(true);

        setTimeout(() => {
            const selectedTheme = themeOptions[formData.theme];
            const selectedVibe = vibeOptions.find(v => v.value === formData.vibe);
            const selectedTypography = typographyOptions.find(t => t.value === formData.typography);

            const prompt = `Professional Logo Design Brief

BUSINESS INFORMATION:
• Business Name: ${formData.businessType}
• Industry: ${formData.industry}
• Target Audience: ${formData.targetCustomers}
• Core Offerings: ${formData.keyProducts}
• Unique Value Proposition: ${formData.uniqueness}

DESIGN SPECIFICATIONS:
• Theme: ${selectedTheme?.name} - ${selectedTheme?.description}
• Brand Vibe: ${selectedVibe?.label} - ${selectedVibe?.description}
• Typography Style: ${selectedTypography?.label} - ${selectedTypography?.description}
• Recommended Fonts: ${selectedTypography?.fonts}

COLOR PALETTE:
• Primary Color: ${formData.primaryColor}
• Secondary Color: ${formData.secondaryColor}
• Color Psychology: ${getColorPsychology(formData.primaryColor)}

DESIGN REQUIREMENTS:
Create a professional, scalable vector logo that embodies a ${selectedVibe?.label.toLowerCase()} aesthetic for ${formData.businessType}, operating in the ${formData.industry} sector. The design should appeal to ${formData.targetCustomers} and communicate ${formData.uniqueness}.

TECHNICAL SPECIFICATIONS:
• Format: Vector (SVG/AI), scalable to any size
• Style: ${selectedTheme?.name}, ${selectedVibe?.label.toLowerCase()}
• Typography: ${selectedTypography?.label} (${selectedTypography?.fonts})
• Primary Color: ${formData.primaryColor}
• Secondary Color: ${formData.secondaryColor}
• Background: Transparent
• Versatility: Works in color, black & white, and single color
• Applications: Digital (website, social media) and Print (business cards, signage)

INSPIRATION KEYWORDS:
${generateKeywords()}

EXCLUSIONS:
• Avoid generic clipart or stock imagery
• No overly complex details that don't scale well
• Avoid trends that may date quickly
• No illegible or overly decorative typography
• Ensure cultural sensitivity and appropriateness`;

            setGeneratedPrompt(prompt);
            setEditablePrompt(prompt);
            setIsPromptGenerated(true);
            setIsGenerating(false);

            // Scroll to prompt section
            setTimeout(() => {
                document.getElementById('prompt-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }, 1500);
    };

    // Get color psychology description
    const getColorPsychology = (color) => {
        const colorMap = {
            '#2563EB': 'Trust, stability, professionalism',
            '#7C3AED': 'Creativity, wisdom, luxury',
            '#0891B2': 'Tranquility, innovation, clarity',
            '#059669': 'Growth, harmony, freshness',
            '#DC2626': 'Energy, passion, urgency',
            '#000000': 'Sophistication, elegance, authority',
            '#EC4899': 'Playfulness, creativity, boldness',
            '#F59E0B': 'Optimism, warmth, confidence',
            '#16A34A': 'Nature, health, sustainability'
        };

        return colorMap[color] || 'Distinctive, memorable, brand-aligned';
    };

    // --- SMART LOGO GENERATION LOGIC ---

    // Helper: Select best icons
    const getBestIcons = (industry, vibe) => {
        let icons = [];

        // Match by industry keyword
        const indLower = industry.toLowerCase();
        Object.keys(iconLibrary).forEach(key => {
            if (indLower.includes(key)) icons.push(...iconLibrary[key]);
        });

        // Fallback or Diversity
        if (icons.length < 2) icons.push(...iconLibrary.general, ...iconLibrary.nature);

        return icons.sort(() => 0.5 - Math.random());
    };

    // Helper: Get Initials for Monogram
    const getInitials = (name) => {
        return name
            .split(' ')
            .map(word => word[0])
            .join('')
            .toUpperCase()
            .slice(0, 2);
    };

    const generateLogos = () => {
        setIsGenerating(true);
        setTimeout(() => {
            const icons = getBestIcons(formData.industry, formData.vibe);
            const initials = getInitials(formData.businessType);
            const theme = formData.theme;

            // Backup Icon
            const BackupIcon = Sparkles;

            // --- SMART THEME LOGIC ---
            // Define rules based on the selected "Theme"
            let themeFont = fontLibrary.modern;
            let themeStroke = 2;
            let themeShape = Hexagon; // Default abstract shape

            switch (theme) {
                case 'luxury':
                    themeFont = fontLibrary.elegant;
                    themeStroke = 1; // Thin, elegant lines
                    themeShape = Circle; // Clean circles
                    break;
                case 'vintage':
                    themeFont = fontLibrary.classic;
                    themeStroke = 2; // Hand-drawn feel
                    themeShape = Award;
                    break;
                case 'modern':
                case 'tech':
                    themeFont = fontLibrary.tech;
                    themeStroke = 1.5;
                    themeShape = Hexagon;
                    break;
                case 'playful':
                    themeFont = fontLibrary.playful;
                    themeStroke = 2.5; // Bold, bubble-like
                    themeShape = Star;
                    break;
                case 'professional':
                    themeFont = fontLibrary.bold;
                    themeStroke = 2;
                    themeShape = Shield;
                    break;
                case 'natural':
                    themeFont = fontLibrary.minimal;
                    themeStroke = 1.5;
                    themeShape = Circle; // Organic
                    break;
                case 'creative':
                    themeFont = fontLibrary.elegant;
                    themeStroke = 2;
                    themeShape = Triangle;
                    break;
                default:
                    themeFont = fontLibrary.modern;
            }

            // Create 4 distinct variations
            const variations = [
                // 1. Theme-Specific Iconic (Uses Theme Font & Stroke)
                {
                    id: 1,
                    layout: 'icon-top',
                    type: 'icon',
                    Icon: icons[0] || BackupIcon,
                    font: themeFont,
                    bgColor: 'transparent',
                    accentColor: formData.primaryColor,
                    textColor: isDark ? '#ffffff' : '#000000',
                    strokeWidth: themeStroke,
                    label: `${theme.charAt(0).toUpperCase() + theme.slice(1)} Standard`
                },
                // 2. The "Monogram" (Uses Theme Font for Initials)
                {
                    id: 2,
                    layout: 'monogram',
                    type: 'text',
                    text: initials,
                    font: themeFont,
                    bgColor: formData.primaryColor,
                    accentColor: '#ffffff',
                    textColor: '#ffffff',
                    strokeWidth: themeStroke,
                    label: 'Signature Monogram'
                },
                // 3. The "Abstract/Geometric" (Uses Theme Shape)
                {
                    id: 3,
                    layout: 'abstract',
                    type: 'shape',
                    Icon: themeShape, // Smart Shape Selection
                    font: fontLibrary.modern, // Keep text clean for contrast
                    bgColor: 'transparent',
                    accentColor: formData.secondaryColor,
                    textColor: isDark ? '#ffffff' : '#000000',
                    strokeWidth: 1.5,
                    label: 'Abstract Concept'
                },
                // 4. Badge/Minimal (Uses Vibe font for variety)
                {
                    id: 4,
                    layout: 'badge-minimal',
                    type: 'mix',
                    Icon: icons[1] || icons[0] || BackupIcon,
                    font: fontLibrary[formData.vibe] || fontLibrary.minimal, // Vibe-based fallback
                    bgColor: 'transparent',
                    accentColor: formData.primaryColor,
                    textColor: isDark ? '#ffffff' : '#000000',
                    strokeWidth: themeStroke,
                    label: 'Versatile Badge'
                }
            ];

            setGeneratedLogos(variations);
            setShowVisuals(true);
            setIsGenerating(false);

            // Also generate the prompt as backup
            generatePrompt();

            // Scroll to visuals
            setTimeout(() => {
                document.getElementById('visuals-section')?.scrollIntoView({ behavior: 'smooth' });
            }, 100);
        }, 1500);
    };

    // Helper: Generate Keywords (Kept for Prompt)
    const generateKeywords = () => {
        const keywords = [];
        const vibeKeywords = {
            bold: ['powerful', 'commanding', 'striking', 'assertive'],
            minimal: ['clean', 'simple', 'spacious', 'refined'],
            friendly: ['warm', 'welcoming', 'approachable', 'inviting'],
            elegant: ['graceful', 'sophisticated', 'luxurious', 'refined'],
            energetic: ['dynamic', 'vibrant', 'active', 'lively'],
            trustworthy: ['reliable', 'stable', 'secure', 'dependable'],
            innovative: ['modern', 'cutting-edge', 'progressive', 'forward-thinking'],
            classic: ['timeless', 'traditional', 'enduring', 'established'],
            quirky: ['unique', 'distinctive', 'unconventional', 'creative'],
            premium: ['exclusive', 'high-end', 'prestigious', 'elite']
        };

        const industryKeywords = {
            'Technology & Software': ['digital', 'innovative', 'smart', 'connected'],
            'Healthcare & Wellness': ['caring', 'healing', 'health', 'vitality'],
            'Finance & Banking': ['secure', 'trusted', 'growth', 'prosperity'],
            'Food & Beverage': ['fresh', 'delicious', 'appetizing', 'quality']
        };

        if (formData.vibe && vibeKeywords[formData.vibe]) {
            keywords.push(...vibeKeywords[formData.vibe]);
        }

        if (formData.industry && industryKeywords[formData.industry]) {
            keywords.push(...industryKeywords[formData.industry]);
        }

        keywords.push('memorable', 'versatile', 'professional', 'distinctive');

        return keywords.slice(0, 12).join(', ');
    };

    // Download SVG
    const downloadSVG = (logoId) => {
        const svgElement = document.getElementById(`logo-svg-${logoId}`);
        if (!svgElement) return;

        const serializer = new XMLSerializer();
        const source = serializer.serializeToString(svgElement);
        const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.download = `${formData.businessType.replace(/\s+/g, '_')}_logo_${logoId}.svg`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Copy prompt to clipboard
    const copyPrompt = () => {
        navigator.clipboard.writeText(editablePrompt);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Export to PDF
    const exportToPDF = () => {
        setIsExporting(true);

        try {
            const doc = new jsPDF();
            const pageWidth = doc.internal.pageSize.getWidth();
            const pageHeight = doc.internal.pageSize.getHeight();
            const margin = 20;
            const maxWidth = pageWidth - (margin * 2);
            let yPos = margin;

            // Header with brand colors
            doc.setFillColor(parseInt(formData.primaryColor.slice(1, 3), 16),
                parseInt(formData.primaryColor.slice(3, 5), 16),
                parseInt(formData.primaryColor.slice(5, 7), 16));
            doc.rect(0, 0, pageWidth, 40, 'F');

            doc.setTextColor(255, 255, 255);
            doc.setFontSize(24);
            doc.setFont(undefined, 'bold');
            doc.text('Logo Design Brief', pageWidth / 2, 25, { align: 'center' });

            yPos = 50;

            // Business Information Section
            doc.setTextColor(0, 0, 0);
            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.text('Business Information', margin, yPos);
            yPos += 10;

            doc.setFontSize(10);
            doc.setFont(undefined, 'normal');

            const businessInfo = [
                `Business Name: ${formData.businessType}`,
                `Industry: ${formData.industry}`,
                `Target Customers: ${formData.targetCustomers}`,
                `Key Products/Services: ${formData.keyProducts}`,
                `What Makes Us Unique: ${formData.uniqueness}`
            ];

            businessInfo.forEach(info => {
                const lines = doc.splitTextToSize(info, maxWidth);
                lines.forEach(line => {
                    if (yPos > pageHeight - margin) {
                        doc.addPage();
                        yPos = margin;
                    }
                    doc.text(line, margin, yPos);
                    yPos += 6;
                });
            });

            yPos += 5;

            // Design Specifications Section
            if (yPos > pageHeight - 60) {
                doc.addPage();
                yPos = margin;
            }

            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.text('Design Specifications', margin, yPos);
            yPos += 10;

            doc.setFontSize(10);
            doc.setFont(undefined, 'normal');

            const selectedTheme = themeOptions[formData.theme];
            const selectedVibe = vibeOptions.find(v => v.value === formData.vibe);
            const selectedTypography = typographyOptions.find(t => t.value === formData.typography);

            const designInfo = [
                `Theme: ${selectedTheme?.name} - ${selectedTheme?.description}`,
                `Vibe: ${selectedVibe?.label} - ${selectedVibe?.description}`,
                `Typography: ${selectedTypography?.label} - ${selectedTypography?.description}`
            ];

            designInfo.forEach(info => {
                const lines = doc.splitTextToSize(info, maxWidth);
                lines.forEach(line => {
                    if (yPos > pageHeight - margin) {
                        doc.addPage();
                        yPos = margin;
                    }
                    doc.text(line, margin, yPos);
                    yPos += 6;
                });
            });

            yPos += 5;

            // Color Palette Section
            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.text('Color Palette', margin, yPos);
            yPos += 10;

            // Draw color swatches
            doc.setFillColor(parseInt(formData.primaryColor.slice(1, 3), 16),
                parseInt(formData.primaryColor.slice(3, 5), 16),
                parseInt(formData.primaryColor.slice(5, 7), 16));
            doc.rect(margin, yPos, 30, 15, 'F');
            doc.setFontSize(10);
            doc.setFont(undefined, 'normal');
            doc.text('Primary', margin, yPos + 20);
            doc.text(formData.primaryColor, margin, yPos + 26);

            doc.setFillColor(parseInt(formData.secondaryColor.slice(1, 3), 16),
                parseInt(formData.secondaryColor.slice(3, 5), 16),
                parseInt(formData.secondaryColor.slice(5, 7), 16));
            doc.rect(margin + 40, yPos, 30, 15, 'F');
            doc.text('Secondary', margin + 40, yPos + 20);
            doc.text(formData.secondaryColor, margin + 40, yPos + 26);

            yPos += 35;

            // Professional Prompt Section
            if (yPos > pageHeight - 80) {
                doc.addPage();
                yPos = margin;
            }

            doc.setFontSize(16);
            doc.setFont(undefined, 'bold');
            doc.text('Professional Design Prompt', margin, yPos);
            yPos += 10;

            doc.setFontSize(9);
            doc.setFont(undefined, 'normal');
            const promptLines = doc.splitTextToSize(editablePrompt, maxWidth);

            promptLines.forEach(line => {
                if (yPos > pageHeight - margin) {
                    doc.addPage();
                    yPos = margin;
                }
                doc.text(line, margin, yPos);
                yPos += 5;
            });

            // Footer
            const totalPages = doc.internal.pages.length - 1;
            for (let i = 1; i <= totalPages; i++) {
                doc.setPage(i);
                doc.setFontSize(8);
                doc.setTextColor(128, 128, 128);
                doc.text(
                    `Generated by Logo Co-Pilot | Page ${i} of ${totalPages}`,
                    pageWidth / 2,
                    pageHeight - 10,
                    { align: 'center' }
                );
            }

            doc.save(`${formData.businessType.replace(/\s+/g, '_')}_Logo_Brief.pdf`);
            setIsExporting(false);
        } catch (error) {
            console.error('PDF export error:', error);
            alert('Failed to export PDF. Please try again.');
            setIsExporting(false);
        }
    };

    // Regenerate prompt
    const regeneratePrompt = () => {
        setIsEditing(false);
        generatePrompt();
    };

    return (
        <div className={`logo-copilot-container ${isDark ? 'dark-theme' : 'light-theme'}`}>
            {/* Header */}
            <div className="copilot-header">
                <button className="back-button" onClick={() => setCurrentPage('dashboard')}>
                    ← Back to Dashboard
                </button>

                <button className="theme-toggle" onClick={() => setIsDark(!isDark)}>
                    {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    <span>{isDark ? 'LIGHT' : 'DARK'}</span>
                </button>
            </div>

            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-badge">
                    <Palette size={16} />
                    <span>AI-Powered Design Assistant</span>
                </div>
                <h1 className="hero-title">Logo Co-Pilot</h1>
                <p className="hero-subtitle">
                    Create professional logo design briefs with intelligent prompt generation
                </p>
            </div>

            {/* Main Form */}
            <div className="form-container">
                <form className="copilot-form" onSubmit={(e) => { e.preventDefault(); generatePrompt(); }}>

                    {/* Business Type */}
                    <div className="form-group">
                        <label className="form-label">
                            Business Name *
                            <button
                                type="button"
                                className={`voice-button ${isListening && voiceField === 'businessType' ? 'listening' : ''}`}
                                onClick={() => toggleVoice('businessType')}
                            >
                                {isListening && voiceField === 'businessType' ? <MicOff size={16} /> : <Mic size={16} />}
                            </button>
                        </label>
                        <input
                            type="text"
                            name="businessType"
                            className="form-input"
                            placeholder="e.g., TechFlow Solutions, Green Earth Cafe"
                            value={formData.businessType}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    {/* Industry */}
                    <div className="form-group">
                        <label className="form-label">Industry *</label>
                        <select
                            name="industry"
                            className="form-select"
                            value={formData.industry}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select your industry</option>
                            {industryOptions.map(industry => (
                                <option key={industry} value={industry}>{industry}</option>
                            ))}
                        </select>
                    </div>

                    {/* Target Customers */}
                    <div className="form-group">
                        <label className="form-label">
                            Target Customers *
                            <button
                                type="button"
                                className={`voice-button ${isListening && voiceField === 'targetCustomers' ? 'listening' : ''}`}
                                onClick={() => toggleVoice('targetCustomers')}
                            >
                                {isListening && voiceField === 'targetCustomers' ? <MicOff size={16} /> : <Mic size={16} />}
                            </button>
                        </label>
                        <input
                            type="text"
                            name="targetCustomers"
                            className="form-input"
                            placeholder="e.g., College students, Small business owners, Health-conscious millennials"
                            value={formData.targetCustomers}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    {/* Key Products/Services */}
                    <div className="form-group">
                        <label className="form-label">
                            Key Products / Services *
                            <button
                                type="button"
                                className={`voice-button ${isListening && voiceField === 'keyProducts' ? 'listening' : ''}`}
                                onClick={() => toggleVoice('keyProducts')}
                            >
                                {isListening && voiceField === 'keyProducts' ? <MicOff size={16} /> : <Mic size={16} />}
                            </button>
                        </label>
                        <textarea
                            name="keyProducts"
                            className="form-textarea"
                            placeholder="What are you selling?"
                            value={formData.keyProducts}
                            onChange={handleInputChange}
                            rows="3"
                            required
                        />
                    </div>

                    {/* Uniqueness */}
                    <div className="form-group">
                        <label className="form-label">
                            What Makes Your Business Unique? *
                            <button
                                type="button"
                                className={`voice-button ${isListening && voiceField === 'uniqueness' ? 'listening' : ''}`}
                                onClick={() => toggleVoice('uniqueness')}
                            >
                                {isListening && voiceField === 'uniqueness' ? <MicOff size={16} /> : <Mic size={16} />}
                            </button>
                        </label>
                        <input
                            type="text"
                            name="uniqueness"
                            className="form-input"
                            placeholder="e.g., Organic ingredients, 24/7 support, Handcrafted products"
                            value={formData.uniqueness}
                            onChange={handleInputChange}
                            required
                        />
                    </div>

                    {/* Theme Selection */}
                    <div className="form-group">
                        <label className="form-label">Logo Theme *</label>
                        <div className="theme-grid">
                            {Object.keys(themeOptions).map(themeKey => (
                                <button
                                    key={themeKey}
                                    type="button"
                                    className={`theme-card ${formData.theme === themeKey ? 'selected' : ''}`}
                                    onClick={() => setFormData(prev => ({ ...prev, theme: themeKey }))}
                                >
                                    <div className="theme-colors">
                                        {themeOptions[themeKey].primaryColors.slice(0, 3).map((color, idx) => (
                                            <div
                                                key={idx}
                                                className="theme-color-dot"
                                                style={{ backgroundColor: color }}
                                            />
                                        ))}
                                    </div>
                                    <h4>{themeOptions[themeKey].name}</h4>
                                    <p>{themeOptions[themeKey].description}</p>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Vibe Selection */}
                    <div className="form-group">
                        <label className="form-label">Brand Vibe *</label>
                        <select
                            name="vibe"
                            className="form-select"
                            value={formData.vibe}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select brand vibe</option>
                            {vibeOptions.map(vibe => (
                                <option key={vibe.value} value={vibe.value}>
                                    {vibe.label} - {vibe.description}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Color Selection */}
                    {formData.theme && (
                        <div className="color-selection-section">
                            <div className="form-group">
                                <label className="form-label">
                                    Primary Color *
                                    <input
                                        type="color"
                                        value={formData.primaryColor}
                                        onChange={(e) => setFormData(prev => ({ ...prev, primaryColor: e.target.value }))}
                                        className="color-picker-input"
                                    />
                                </label>
                                <div className="color-palette">
                                    {suggestedColors.primary.map((color, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            className={`color-swatch ${formData.primaryColor === color ? 'selected' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => setFormData(prev => ({ ...prev, primaryColor: color }))}
                                            title={color}
                                        >
                                            {formData.primaryColor === color && <Check size={16} color="#fff" />}
                                        </button>
                                    ))}
                                </div>
                                <div className="color-display">{formData.primaryColor}</div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Secondary Color *
                                    <input
                                        type="color"
                                        value={formData.secondaryColor}
                                        onChange={(e) => setFormData(prev => ({ ...prev, secondaryColor: e.target.value }))}
                                        className="color-picker-input"
                                    />
                                </label>
                                <div className="color-palette">
                                    {suggestedColors.secondary.map((color, idx) => (
                                        <button
                                            key={idx}
                                            type="button"
                                            className={`color-swatch ${formData.secondaryColor === color ? 'selected' : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => setFormData(prev => ({ ...prev, secondaryColor: color }))}
                                            title={color}
                                        >
                                            {formData.secondaryColor === color && <Check size={16} color="#fff" />}
                                        </button>
                                    ))}
                                </div>
                                <div className="color-display">{formData.secondaryColor}</div>
                            </div>
                        </div>
                    )}

                    {/* Typography Selection */}
                    <div className="form-group">
                        <label className="form-label">Typography Style *</label>
                        <select
                            name="typography"
                            className="form-select"
                            value={formData.typography}
                            onChange={handleInputChange}
                            required
                        >
                            <option value="">Select typography style</option>
                            {typographyOptions.map(typo => (
                                <option key={typo.value} value={typo.value}>
                                    {typo.label} - {typo.description}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Generate Button */}
                    <button
                        type="button"
                        className="generate-button"
                        onClick={generateLogos}
                        disabled={isGenerating}
                    >
                        {isGenerating ? (
                            <>
                                <RefreshCw className="spinner" size={20} />
                                Generating Visuals...
                            </>
                        ) : (
                            <>
                                <Sparkles size={20} />
                                Generate Professional Logos
                            </>
                        )}
                    </button>
                </form>
            </div>

            {/* Visuals Section - Smart Logo Generator */}
            {showVisuals && (
                <div className="visuals-section" id="visuals-section">
                    <h2 className="section-title">AI-Generated Logo Concepts</h2>
                    <p className="section-subtitle">Professional concepts generated based on your brand profile.</p>

                    <div className="logo-grid">
                        {generatedLogos.map((logo) => (
                            <div key={logo.id} className="logo-card">
                                <div className="logo-preview-area" style={{ backgroundColor: logo.layout === 'badge' ? 'transparent' : logo.bgColor }}>
                                    <svg
                                        id={`logo-svg-${logo.id}`}
                                        viewBox="0 0 400 300"
                                        xmlns="http://www.w3.org/2000/svg"
                                        className={`logo-svg layout-${logo.layout}`}
                                    >
                                        <style>
                                            {`
                                                .logo-text { font-family: ${logo.font}; font-weight: bold; }
                                                .logo-sub { font-family: ${logo.font}; font-weight: normal; letter-spacing: 2px; }
                                            `}
                                        </style>

                                        {/* 1. Icon Top (Standard) */}
                                        {logo.layout === 'icon-top' && (
                                            <>
                                                <g transform="translate(160, 80) scale(3)">
                                                    <logo.Icon size={24} color={logo.accentColor} strokeWidth={logo.strokeWidth} />
                                                </g>
                                                <text x="200" y="220" textAnchor="middle" fill={logo.textColor} fontSize="32" className="logo-text">
                                                    {formData.businessType}
                                                </text>
                                            </>
                                        )}

                                        {/* 2. Monogram Special */}
                                        {logo.layout === 'monogram' && (
                                            <>
                                                {/* Background Circle/Square */}
                                                <rect x="125" y="75" width="150" height="150" rx="20" fill={logo.bgColor} />
                                                <text x="200" y="185" textAnchor="middle" fill="#ffffff" fontSize="80" fontWeight="bold" fontFamily="serif">
                                                    {logo.text}
                                                </text>
                                                <text x="200" y="260" textAnchor="middle" fill={logo.textColor === '#ffffff' ? '#ffffff' : '#000000'} fontSize="24" className="logo-text" style={{ textTransform: 'uppercase', letterSpacing: '4px' }}>
                                                    {formData.businessType}
                                                </text>
                                            </>
                                        )}

                                        {/* 3. Abstract Geometric */}
                                        {logo.layout === 'abstract' && (
                                            <>
                                                <g transform="translate(150, 70) scale(4)">
                                                    <logo.Icon size={24} color={logo.accentColor} strokeWidth={1} opacity="0.8" />
                                                </g>
                                                {/* Overlay smaller icon if available */}
                                                <g transform="translate(182, 102) scale(1.5)">
                                                    <Sparkles size={24} color={logo.textColor} strokeWidth={2} />
                                                </g>
                                                <text x="200" y="230" textAnchor="middle" fill={logo.textColor} fontSize="36" className="logo-text" style={{ letterSpacing: '2px' }}>
                                                    {formData.businessType.toLowerCase()}
                                                </text>
                                            </>
                                        )}

                                        {/* 4. Badge Minimal */}
                                        {logo.layout === 'badge-minimal' && (
                                            <>
                                                <circle cx="200" cy="140" r="50" fill="none" stroke={logo.accentColor} strokeWidth="3" />
                                                <g transform="translate(176, 116) scale(2)">
                                                    <logo.Icon size={24} color={logo.textColor} strokeWidth={1.5} />
                                                </g>
                                                <text x="200" y="220" textAnchor="middle" fill={logo.textColor} fontSize="28" className="logo-text">
                                                    {formData.businessType}
                                                </text>
                                                <line x1="160" y1="235" x2="240" y2="235" stroke={logo.accentColor} strokeWidth="2" />
                                            </>
                                        )}
                                    </svg>
                                </div>
                                <div className="logo-card-footer">
                                    <span className="logo-label">{logo.label}</span>
                                    <button className="download-icon-btn" onClick={() => downloadSVG(logo.id)} title="Download SVG">
                                        <Download size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Generated Prompt Section */}
            {isPromptGenerated && (
                <div className="prompt-section" id="prompt-section">
                    <div className="prompt-header">
                        <div>
                            <h2 className="prompt-title">Your Professional Logo Brief</h2>
                            <p className="prompt-subtitle">Copy this prompt or customize it to your needs</p>
                        </div>
                        <div className="prompt-actions">
                            <button
                                className="action-button"
                                onClick={() => setIsEditing(!isEditing)}
                            >
                                <Edit3 size={18} />
                                {isEditing ? 'Done Editing' : 'Edit Brief'}
                            </button>
                            <button
                                className="action-button"
                                onClick={regeneratePrompt}
                            >
                                <RefreshCw size={18} />
                                Regenerate
                            </button>
                        </div>
                    </div>

                    {isEditing ? (
                        <div className="prompt-editor">
                            <div className="editor-toolbar">
                                <button
                                    type="button"
                                    className={`voice-button large ${isListening && voiceField === 'prompt' ? 'listening' : ''}`}
                                    onClick={() => toggleVoice('prompt')}
                                >
                                    {isListening && voiceField === 'prompt' ? (
                                        <>
                                            <MicOff size={16} />
                                            Stop Recording
                                        </>
                                    ) : (
                                        <>
                                            <Mic size={16} />
                                            Voice Input
                                        </>
                                    )}
                                </button>
                            </div>
                            <textarea
                                ref={textareaRef}
                                className="prompt-textarea"
                                value={editablePrompt}
                                onChange={(e) => setEditablePrompt(e.target.value)}
                                rows="20"
                            />
                        </div>
                    ) : (
                        <div className="prompt-display">
                            <pre>{editablePrompt}</pre>
                        </div>
                    )}

                    <div className="prompt-footer">
                        <button
                            className="primary-button"
                            onClick={copyPrompt}
                        >
                            {copied ? (
                                <>
                                    <Check size={18} />
                                    Copied to Clipboard!
                                </>
                            ) : (
                                <>
                                    <Copy size={18} />
                                    Copy to Clipboard
                                </>
                            )}
                        </button>
                        <button
                            className="primary-button"
                            onClick={exportToPDF}
                            disabled={isExporting}
                        >
                            {isExporting ? (
                                <>
                                    <div className="spinner" />
                                    Exporting...
                                </>
                            ) : (
                                <>
                                    <Download size={18} />
                                    Export to PDF
                                </>
                            )}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default LogoCoPilot;