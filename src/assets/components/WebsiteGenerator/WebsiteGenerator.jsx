import React, { useState } from 'react';
import {
    Mail, Phone, MapPin, Facebook, Instagram, Twitter,
    Linkedin, Briefcase, BookOpen, ShoppingBag, Palette,
    Rocket, Edit, Save, Globe, Camera, ArrowLeft,
    Trash2, Plus, Download, Send
} from 'lucide-react';
import './WebsiteGenerator.css';

const WebsiteGenerator = ({ isDark = false, setCurrentPage }) => {
    const [formData, setFormData] = useState({
        businessName: '',
        tagline: '',
        logo: null,
        logoPreview: '',
        aboutDescription: '',
        aboutImage: null,
        aboutImagePreview: '',
        products: [],
        contactEmail: '',
        contactPhone: '',
        address: '',
        socialLinks: {
            facebook: '',
            instagram: '',
            twitter: '',
            linkedin: ''
        },
        primaryColor: '#667eea',
        secondaryColor: '#764ba2',
        fontFamily: 'Inter',
        fontSize: 'medium',
    });

    const [selectedTemplate, setSelectedTemplate] = useState('modern');
    const [showWebsite, setShowWebsite] = useState(false);
    const [currentWebsitePage, setCurrentWebsitePage] = useState('home');
    const [productForm, setProductForm] = useState({
        name: '',
        description: '',
        price: '',
        image: null,
        imagePreview: ''
    });

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        if (name.includes('.')) {
            const [parent, child] = name.split('.');
            setFormData({
                ...formData,
                [parent]: { ...formData[parent], [child]: value }
            });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleImageUpload = (e, field) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                if (field === 'logo') {
                    setFormData({ ...formData, logo: file, logoPreview: reader.result });
                } else if (field === 'aboutImage') {
                    setFormData({ ...formData, aboutImage: file, aboutImagePreview: reader.result });
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleProductImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProductForm({ ...productForm, image: file, imagePreview: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const addProduct = () => {
        if (productForm.name && productForm.description) {
            setFormData({
                ...formData,
                products: [...formData.products, { ...productForm, id: Date.now() }]
            });
            setProductForm({ name: '', description: '', price: '', image: null, imagePreview: '' });
        }
    };

    const removeProduct = (id) => {
        setFormData({
            ...formData,
            products: formData.products.filter(p => p.id !== id)
        });
    };

    const handleCreateWebsite = (e) => {
        e.preventDefault();
        setShowWebsite(true);
        setCurrentWebsitePage('home');
        setTimeout(() => {
            document.getElementById('website-preview')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    };

    const handleEditWebsite = () => {
        setShowWebsite(false);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const generateHTMLExport = () => {
        const template = selectedTemplate;
        const data = formData;

        // Generate complete standalone HTML
        const htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${data.businessName || 'My Website'}</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;600;700&family=Montserrat:wght@300;400;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: ${data.fontFamily}, sans-serif;
            line-height: 1.6;
            color: #333;
            background: #f5f7fa;
        }
        
        .template {
            min-height: 100vh;
            --primary-color: ${data.primaryColor};
            --secondary-color: ${data.secondaryColor};
        }
        
        /* Navigation */
        .template-nav {
            background: white;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
            position: sticky;
            top: 0;
            z-index: 1000;
        }
        
        .nav-container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px 40px;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .nav-logo {
            height: 40px;
            margin-right: 15px;
        }
        
        .nav-brand {
            font-size: 24px;
            font-weight: 700;
            color: var(--primary-color);
        }
        
        .nav-links {
            display: flex;
            gap: 30px;
        }
        
        .nav-links a {
            text-decoration: none;
            color: #333;
            font-weight: 600;
            transition: color 0.3s;
            cursor: pointer;
        }
        
        .nav-links a:hover,
        .nav-links a.active {
            color: var(--primary-color);
        }
        
        /* Page Content */
        .page-content {
            display: none;
        }
        
        .page-content.active {
            display: block;
        }
        
        /* Hero Section */
        .hero-section {
            background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
            color: white;
            padding: 120px 40px;
            text-align: center;
        }
        
        .hero-title {
            font-size: 56px;
            font-weight: 800;
            margin-bottom: 20px;
        }
        
        .hero-tagline {
            font-size: 24px;
            margin-bottom: 40px;
            opacity: 0.9;
        }
        
        .cta-button {
            padding: 16px 40px;
            font-size: 18px;
            font-weight: 700;
            background: white;
            color: var(--primary-color);
            border: none;
            border-radius: 50px;
            cursor: pointer;
            transition: transform 0.3s;
        }
        
        .cta-button:hover {
            transform: translateY(-3px);
        }
        
        /* Featured Products */
        .featured-products {
            max-width: 1200px;
            margin: 80px auto;
            padding: 0 40px;
        }
        
        .featured-products h2 {
            text-align: center;
            font-size: 42px;
            margin-bottom: 50px;
            color: #2d3748;
        }
        
        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }
        
        .product-card-mini {
            background: white;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
            transition: transform 0.3s;
        }
        
        .product-card-mini:hover {
            transform: translateY(-10px);
        }
        
        .product-card-mini img {
            width: 100%;
            height: 200px;
            object-fit: cover;
        }
        
        .product-card-mini h3 {
            padding: 20px;
            font-size: 20px;
            color: #2d3748;
        }
        
        .product-card-mini .price {
            padding: 0 20px 20px;
            font-size: 24px;
            font-weight: 700;
            color: var(--primary-color);
        }
        
        /* About Page */
        .about-page {
            max-width: 1000px;
            margin: 80px auto;
            padding: 0 40px;
        }
        
        .about-container h1 {
            font-size: 48px;
            margin-bottom: 40px;
            text-align: center;
            color: #2d3748;
        }
        
        .about-image {
            width: 100%;
            max-width: 600px;
            height: 400px;
            object-fit: cover;
            border-radius: 16px;
            margin: 0 auto 40px;
            display: block;
        }
        
        .about-text {
            font-size: 18px;
            line-height: 1.8;
            color: #4a5568;
            text-align: center;
        }
        
        /* Products Page */
        .products-page {
            max-width: 1200px;
            margin: 80px auto;
            padding: 0 40px;
        }
        
        .products-page h1 {
            font-size: 48px;
            margin-bottom: 50px;
            text-align: center;
            color: #2d3748;
        }
        
        .products-grid-full {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 30px;
        }
        
        .product-card {
            background: white;
            border-radius: 16px;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        
        .product-image img {
            width: 100%;
            height: 250px;
            object-fit: cover;
        }
        
        .product-info {
            padding: 25px;
        }
        
        .product-info h3 {
            font-size: 22px;
            margin-bottom: 15px;
            color: #2d3748;
        }
        
        .product-info p {
            color: #4a5568;
            margin-bottom: 20px;
        }
        
        .product-price {
            font-size: 28px;
            font-weight: 700;
            color: var(--primary-color);
            margin-bottom: 20px;
        }
        
        .buy-button {
            width: 100%;
            padding: 14px;
            background: var(--primary-color);
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 700;
            cursor: pointer;
            transition: opacity 0.3s;
        }
        
        .buy-button:hover {
            opacity: 0.9;
        }
        
        .no-products {
            text-align: center;
            font-size: 18px;
            color: #718096;
            padding: 60px 0;
        }
        
        /* Contact Page */
        .contact-page {
            max-width: 1000px;
            margin: 80px auto;
            padding: 0 40px;
        }
        
        .contact-page h1 {
            font-size: 48px;
            margin-bottom: 50px;
            text-align: center;
            color: #2d3748;
        }
        
        .contact-container {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 40px;
        }
        
        .contact-item {
            display: flex;
            gap: 15px;
            margin-bottom: 20px;
        }
        
        .contact-item strong {
            display: block;
            margin-bottom: 5px;
            color: #2d3748;
        }
        
        .contact-item p {
            color: #4a5568;
        }
        
        .social-links {
            margin-top: 30px;
        }
        
        .social-links strong {
            display: block;
            margin-bottom: 15px;
            color: #2d3748;
        }
        
        .social-icons {
            display: flex;
            gap: 15px;
        }
        
        .social-icons a {
            color: var(--primary-color);
            text-decoration: none;
        }
        
        .contact-form-box h3 {
            margin-bottom: 25px;
            color: #2d3748;
        }
        
        .contact-form {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        
        .contact-form input,
        .contact-form textarea {
            padding: 15px;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            font-family: inherit;
            font-size: 15px;
        }
        
        .contact-form button {
            padding: 15px;
            background: var(--primary-color);
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 700;
            cursor: pointer;
            transition: opacity 0.3s;
        }
        
        .contact-form button:hover {
            opacity: 0.9;
        }
        
        /* Footer */
        .template-footer {
            background: #2d3748;
            color: white;
            text-align: center;
            padding: 40px 20px;
            margin-top: 80px;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .nav-container {
                flex-direction: column;
                gap: 20px;
            }
            
            .hero-title {
                font-size: 36px;
            }
            
            .contact-container {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div class="template modern-template">
        <nav class="template-nav">
            <div class="nav-container">
                ${data.logoPreview ? `<img src="${data.logoPreview}" alt="Logo" class="nav-logo">` : ''}
                <div class="nav-brand">${data.businessName || 'Business'}</div>
                <div class="nav-links">
                    <a href="#" onclick="showPage('home')" class="active" id="nav-home">Home</a>
                    <a href="#" onclick="showPage('about')" id="nav-about">About</a>
                    <a href="#" onclick="showPage('products')" id="nav-products">Products</a>
                    <a href="#" onclick="showPage('contact')" id="nav-contact">Contact</a>
                </div>
            </div>
        </nav>

        <!-- Home Page -->
        <div class="page-content active" id="page-home">
            <section class="hero-section">
                <div class="hero-content">
                    <h1 class="hero-title">${data.businessName || 'Your Business Name'}</h1>
                    <p class="hero-tagline">${data.tagline || 'Your Tagline Here'}</p>
                    <button class="cta-button" onclick="showPage('products')">Explore Products</button>
                </div>
            </section>
            ${data.products.length > 0 ? `
            <section class="featured-products">
                <h2>Featured Products</h2>
                <div class="products-grid">
                    ${data.products.slice(0, 3).map(product => `
                        <div class="product-card-mini">
                            ${product.imagePreview ? `<img src="${product.imagePreview}" alt="${product.name}">` : ''}
                            <h3>${product.name}</h3>
                            ${product.price ? `<p class="price">₹${product.price}</p>` : ''}
                        </div>
                    `).join('')}
                </div>
            </section>
            ` : ''}
        </div>

        <!-- About Page -->
        <div class="page-content" id="page-about">
            <section class="about-page">
                <div class="about-container">
                    <h1>About Us</h1>
                    ${data.aboutImagePreview ? `<img src="${data.aboutImagePreview}" alt="About" class="about-image">` : ''}
                    <p class="about-text">${data.aboutDescription || 'Tell your story here...'}</p>
                </div>
            </section>
        </div>

        <!-- Products Page -->
        <div class="page-content" id="page-products">
            <section class="products-page">
                <h1>Our Products</h1>
                <div class="products-grid-full">
                    ${data.products.length > 0 ? data.products.map(product => `
                        <div class="product-card">
                            ${product.imagePreview ? `<div class="product-image"><img src="${product.imagePreview}" alt="${product.name}"></div>` : ''}
                            <div class="product-info">
                                <h3>${product.name}</h3>
                                <p>${product.description}</p>
                                ${product.price ? `<p class="product-price">₹${product.price}</p>` : ''}
                                <button class="buy-button">Add to Cart</button>
                            </div>
                        </div>
                    `).join('') : '<p class="no-products">No products added yet.</p>'}
                </div>
            </section>
        </div>

        <!-- Contact Page -->
        <div class="page-content" id="page-contact">
            <section class="contact-page">
                <h1>Contact Us</h1>
                <div class="contact-container">
                    <div class="contact-info-box">
                        ${data.contactEmail ? `
                        <div class="contact-item">
                            <div>
                                <strong>Email</strong>
                                <p>${data.contactEmail}</p>
                            </div>
                        </div>
                        ` : ''}
                        ${data.contactPhone ? `
                        <div class="contact-item">
                            <div>
                                <strong>Phone</strong>
                                <p>${data.contactPhone}</p>
                            </div>
                        </div>
                        ` : ''}
                        ${data.address ? `
                        <div class="contact-item">
                            <div>
                                <strong>Address</strong>
                                <p>${data.address}</p>
                            </div>
                        </div>
                        ` : ''}
                        ${(data.socialLinks.facebook || data.socialLinks.instagram || data.socialLinks.twitter || data.socialLinks.linkedin) ? `
                        <div class="social-links">
                            <strong>Follow Us</strong>
                            <div class="social-icons">
                                ${data.socialLinks.facebook ? `<a href="${data.socialLinks.facebook}">Facebook</a>` : ''}
                                ${data.socialLinks.instagram ? `<a href="${data.socialLinks.instagram}">Instagram</a>` : ''}
                                ${data.socialLinks.twitter ? `<a href="${data.socialLinks.twitter}">Twitter</a>` : ''}
                                ${data.socialLinks.linkedin ? `<a href="${data.socialLinks.linkedin}">LinkedIn</a>` : ''}
                            </div>
                        </div>
                        ` : ''}
                    </div>
                    <div class="contact-form-box">
                        <h3>Send us a message</h3>
                        <form class="contact-form" onsubmit="return false;">
                            <input type="text" placeholder="Your Name" required>
                            <input type="email" placeholder="Your Email" required>
                            <textarea placeholder="Your Message" rows="5" required></textarea>
                            <button type="submit">Send Message</button>
                        </form>
                    </div>
                </div>
            </section>
        </div>

        <footer class="template-footer">
            <p>© 2026 ${data.businessName || 'Your Business'}. All rights reserved.</p>
        </footer>
    </div>

    <script>
        function showPage(pageName) {
            // Hide all pages
            document.querySelectorAll('.page-content').forEach(page => {
                page.classList.remove('active');
            });
            
            // Remove active class from all nav links
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.classList.remove('active');
            });
            
            // Show selected page
            document.getElementById('page-' + pageName).classList.add('active');
            
            // Add active class to clicked nav link
            document.getElementById('nav-' + pageName).classList.add('active');
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    </script>
</body>
</html>`;

        // Create blob and download
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${(data.businessName || 'website').replace(/\s+/g, '_').toLowerCase()}.html`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    };

    // Modern Template
    const ModernTemplate = ({ data, activePage }) => {
        const fontClass = `font-${data.fontFamily.toLowerCase()}`;
        const sizeClass = `size-${data.fontSize}`;

        return (
            <div className={`template modern-template ${fontClass} ${sizeClass}`} style={{ '--primary-color': data.primaryColor, '--secondary-color': data.secondaryColor }}>
                <nav className="template-nav">
                    <div className="nav-container">
                        {data.logoPreview && <img src={data.logoPreview} alt="Logo" className="nav-logo" />}
                        <div className="nav-brand">{data.businessName || 'Business'}</div>
                        <div className="nav-links">
                            <a onClick={() => setCurrentWebsitePage('home')} className={activePage === 'home' ? 'active' : ''}>Home</a>
                            <a onClick={() => setCurrentWebsitePage('about')} className={activePage === 'about' ? 'active' : ''}>About</a>
                            <a onClick={() => setCurrentWebsitePage('products')} className={activePage === 'products' ? 'active' : ''}>Products</a>
                            <a onClick={() => setCurrentWebsitePage('contact')} className={activePage === 'contact' ? 'active' : ''}>Contact</a>
                        </div>
                    </div>
                </nav>

                {activePage === 'home' && (
                    <div className="page-content">
                        <section className="hero-section">
                            <div className="hero-content">
                                <h1 className="hero-title">{data.businessName || 'Your Business Name'}</h1>
                                <p className="hero-tagline">{data.tagline || 'Your Tagline Here'}</p>
                                <button className="cta-button" onClick={() => setCurrentWebsitePage('products')}>Explore Products</button>
                            </div>
                        </section>
                        {data.products.length > 0 && (
                            <section className="featured-products">
                                <h2>Featured Products</h2>
                                <div className="products-grid">
                                    {data.products.slice(0, 3).map(product => (
                                        <div key={product.id} className="product-card-mini">
                                            {product.imagePreview && <img src={product.imagePreview} alt={product.name} />}
                                            <h3>{product.name}</h3>
                                            {product.price && <p className="price">₹{product.price}</p>}
                                        </div>
                                    ))}
                                </div>
                            </section>
                        )}
                    </div>
                )}

                {activePage === 'about' && (
                    <div className="page-content">
                        <section className="about-page">
                            <div className="about-container">
                                <h1>About Us</h1>
                                {data.aboutImagePreview && <img src={data.aboutImagePreview} alt="About" className="about-image" />}
                                <p className="about-text">{data.aboutDescription || 'Tell your story here...'}</p>
                            </div>
                        </section>
                    </div>
                )}

                {activePage === 'products' && (
                    <div className="page-content">
                        <section className="products-page">
                            <h1>Our Products</h1>
                            <div className="products-grid-full">
                                {data.products.length > 0 ? data.products.map(product => (
                                    <div key={product.id} className="product-card">
                                        {product.imagePreview && <div className="product-image"><img src={product.imagePreview} alt={product.name} /></div>}
                                        <div className="product-info">
                                            <h3>{product.name}</h3>
                                            <p>{product.description}</p>
                                            {product.price && <p className="product-price">₹{product.price}</p>}
                                            <button className="buy-button">Add to Cart</button>
                                        </div>
                                    </div>
                                )) : <p className="no-products">No products added yet.</p>}
                            </div>
                        </section>
                    </div>
                )}

                {activePage === 'contact' && (
                    <div className="page-content">
                        <section className="contact-page">
                            <h1>Contact Us</h1>
                            <div className="contact-container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '40px' }}>
                                <div className="contact-info-box">
                                    {data.contactEmail && (
                                        <div className="contact-item" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                                            <Mail size={24} style={{ color: data.primaryColor }} />
                                            <div><strong>Email</strong><p>{data.contactEmail}</p></div>
                                        </div>
                                    )}
                                    {data.contactPhone && (
                                        <div className="contact-item" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                                            <Phone size={24} style={{ color: data.primaryColor }} />
                                            <div><strong>Phone</strong><p>{data.contactPhone}</p></div>
                                        </div>
                                    )}
                                    {data.address && (
                                        <div className="contact-item" style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
                                            <MapPin size={24} style={{ color: data.primaryColor }} />
                                            <div><strong>Address</strong><p>{data.address}</p></div>
                                        </div>
                                    )}
                                    {(data.socialLinks.facebook || data.socialLinks.instagram || data.socialLinks.twitter || data.socialLinks.linkedin) && (
                                        <div className="social-links" style={{ marginTop: '30px' }}>
                                            <strong style={{ display: 'block', marginBottom: '15px' }}>Follow Us</strong>
                                            <div className="social-icons" style={{ display: 'flex', gap: '15px' }}>
                                                {data.socialLinks.facebook && <a href={data.socialLinks.facebook}><Facebook size={20} /></a>}
                                                {data.socialLinks.instagram && <a href={data.socialLinks.instagram}><Instagram size={20} /></a>}
                                                {data.socialLinks.twitter && <a href={data.socialLinks.twitter}><Twitter size={20} /></a>}
                                                {data.socialLinks.linkedin && <a href={data.socialLinks.linkedin}><Linkedin size={20} /></a>}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <div className="contact-form-box">
                                    <h3>Send us a message</h3>
                                    <form className="contact-form">
                                        <input type="text" placeholder="Your Name" />
                                        <input type="email" placeholder="Your Email" />
                                        <textarea placeholder="Your Message" rows="5"></textarea>
                                        <button type="submit">Send Message</button>
                                    </form>
                                </div>
                            </div>
                        </section>
                    </div>
                )}

                <footer className="template-footer">
                    <p>© 2026 {data.businessName || 'Your Business'}. All rights reserved.</p>
                </footer>
            </div>
        );
    };

    // Minimal Template
    const MinimalTemplate = ({ data, activePage }) => {
        const fontClass = `font-${data.fontFamily.toLowerCase()}`;
        const sizeClass = `size-${data.fontSize}`;

        return (
            <div className={`template minimal-template ${fontClass} ${sizeClass}`} style={{ '--primary-color': data.primaryColor }}>
                <nav className="minimal-nav">
                    <div className="minimal-nav-brand">{data.businessName || 'Business'}</div>
                    <div className="minimal-nav-links">
                        <a onClick={() => setCurrentWebsitePage('home')} className={activePage === 'home' ? 'active' : ''}>Home</a>
                        <a onClick={() => setCurrentWebsitePage('about')} className={activePage === 'about' ? 'active' : ''}>About</a>
                        <a onClick={() => setCurrentWebsitePage('products')} className={activePage === 'products' ? 'active' : ''}>Products</a>
                        <a onClick={() => setCurrentWebsitePage('contact')} className={activePage === 'contact' ? 'active' : ''}>Contact</a>
                    </div>
                </nav>
                {activePage === 'home' && (
                    <div className="minimal-hero">
                        <h1>{data.businessName || 'Business'}</h1>
                        <p>{data.tagline || 'Tagline'}</p>
                        <div className="minimal-divider"></div>
                    </div>
                )}
                {activePage === 'about' && (
                    <div className="minimal-content">
                        <h2>About</h2>
                        {data.aboutImagePreview && <img src={data.aboutImagePreview} alt="About" className="minimal-image" />}
                        <p>{data.aboutDescription || 'About text...'}</p>
                    </div>
                )}
                {activePage === 'products' && (
                    <div className="minimal-content">
                        <h2>Products</h2>
                        <div className="minimal-products">
                            {data.products.map(product => (
                                <div key={product.id} className="minimal-product">
                                    {product.imagePreview && <img src={product.imagePreview} alt={product.name} />}
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    {product.price && <span className="minimal-price">₹{product.price}</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {activePage === 'contact' && (
                    <div className="minimal-content">
                        <h2>Contact</h2>
                        <div className="minimal-contact">
                            {data.contactEmail && <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Mail size={16} /> {data.contactEmail}</p>}
                            {data.contactPhone && <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><Phone size={16} /> {data.contactPhone}</p>}
                            {data.address && <p style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><MapPin size={16} /> {data.address}</p>}
                        </div>
                    </div>
                )}
                <footer className="minimal-footer"><p>{data.businessName || 'Business'} © 2026</p></footer>
            </div>
        );
    };

    // Bold Template
    const BoldTemplate = ({ data, activePage }) => {
        const fontClass = `font-${data.fontFamily.toLowerCase()}`;
        const sizeClass = `size-${data.fontSize}`;

        return (
            <div className={`template bold-template ${fontClass} ${sizeClass}`} style={{ '--primary-color': data.primaryColor }}>
                <nav className="bold-nav">
                    <div className="bold-nav-brand">{data.businessName || 'BUSINESS'}</div>
                    <div className="bold-nav-links">
                        <a onClick={() => setCurrentWebsitePage('home')} className={activePage === 'home' ? 'active' : ''}>HOME</a>
                        <a onClick={() => setCurrentWebsitePage('about')} className={activePage === 'about' ? 'active' : ''}>ABOUT</a>
                        <a onClick={() => setCurrentWebsitePage('products')} className={activePage === 'products' ? 'active' : ''}>PRODUCTS</a>
                        <a onClick={() => setCurrentWebsitePage('contact')} className={activePage === 'contact' ? 'active' : ''}>CONTACT</a>
                    </div>
                </nav>
                {activePage === 'home' && (
                    <>
                        <div className="bold-header">
                            <h1>{data.businessName || 'BUSINESS'}</h1>
                            <p>{data.tagline || 'TAGLINE'}</p>
                        </div>
                        {data.products.length > 0 && (
                            <div className="bold-products-preview">
                                {data.products.slice(0, 2).map(product => (
                                    <div key={product.id} className="bold-product-mini">
                                        {product.imagePreview && <img src={product.imagePreview} alt={product.name} />}
                                        <h3>{product.name}</h3>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
                {activePage === 'about' && (
                    <div className="bold-content">
                        <h2>ABOUT US</h2>
                        {data.aboutImagePreview && <img src={data.aboutImagePreview} alt="About" className="bold-image" />}
                        <p>{data.aboutDescription || 'About content...'}</p>
                    </div>
                )}
                {activePage === 'products' && (
                    <div className="bold-content">
                        <h2>OUR PRODUCTS</h2>
                        <div className="bold-products-grid">
                            {data.products.map(product => (
                                <div key={product.id} className="bold-product-card">
                                    {product.imagePreview && <img src={product.imagePreview} alt={product.name} />}
                                    <h3>{product.name}</h3>
                                    <p>{product.description}</p>
                                    {product.price && <span className="bold-price">₹{product.price}</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
                {activePage === 'contact' && (
                    <div className="bold-content">
                        <h2>GET IN TOUCH</h2>
                        <div className="bold-contact-grid">
                            {data.contactEmail && <div><strong>EMAIL</strong><p>{data.contactEmail}</p></div>}
                            {data.contactPhone && <div><strong>PHONE</strong><p>{data.contactPhone}</p></div>}
                            {data.address && <div><strong>ADDRESS</strong><p>{data.address}</p></div>}
                        </div>
                    </div>
                )}
                <footer className="bold-footer"><p>© {data.businessName || 'BUSINESS'} 2026</p></footer>
            </div>
        );
    };

    return (
        <div className={`website-generator ${isDark ? 'dark-mode' : 'light-mode'}`}>
            <button className="back-to-dashboard" onClick={() => setCurrentPage('dashboard')}>
                <ArrowLeft size={18} />
                <span>Back to Dashboard</span>
            </button>

            {!showWebsite ? (
                <div className="generator-form-section">
                    <div className="generator-hero">
                        <h1 className="generator-title">Advanced Website Generator</h1>
                        <p className="generator-subtitle">Create a fully customizable multi-page website with products, images, and more</p>
                    </div>

                    <div className="form-container">
                        <form className="generator-form" onSubmit={handleCreateWebsite}>
                            {/* Business Information */}
                            <div className="form-section">
                                <h3 className="form-section-title">
                                    <Briefcase size={20} /> Business Information
                                </h3>
                                <div className="form-group">
                                    <label className="form-label">Business Name *</label>
                                    <input name="businessName" className="form-input" placeholder="e.g., Joe's Coffee Shop" value={formData.businessName} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Tagline *</label>
                                    <input name="tagline" className="form-input" placeholder="e.g., Best Coffee in Town" value={formData.tagline} onChange={handleInputChange} required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Logo</label>
                                    <div className="image-upload-box">
                                        <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'logo')} className="file-input" id="logo-upload" />
                                        <label htmlFor="logo-upload" className="file-label">
                                            {formData.logoPreview ? (
                                                <img src={formData.logoPreview} alt="Logo preview" className="image-preview" />
                                            ) : (
                                                <div className="upload-placeholder">
                                                    <Camera size={24} />
                                                    <span>Upload Logo</span>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* About Section */}
                            <div className="form-section">
                                <h3 className="form-section-title">
                                    <BookOpen size={20} /> About Page
                                </h3>
                                <div className="form-group">
                                    <label className="form-label">About Description *</label>
                                    <textarea name="aboutDescription" className="form-textarea" placeholder="Tell your story..." value={formData.aboutDescription} onChange={handleInputChange} rows="5" required />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">About Image</label>
                                    <div className="image-upload-box">
                                        <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'aboutImage')} className="file-input" id="about-upload" />
                                        <label htmlFor="about-upload" className="file-label">
                                            {formData.aboutImagePreview ? (
                                                <img src={formData.aboutImagePreview} alt="About preview" className="image-preview" />
                                            ) : (
                                                <div className="upload-placeholder">
                                                    <Camera size={24} />
                                                    <span>Upload Image</span>
                                                </div>
                                            )}
                                        </label>
                                    </div>
                                </div>
                            </div>

                            {/* Products Section */}
                            <div className="form-section">
                                <h3 className="form-section-title">
                                    <ShoppingBag size={20} /> Products
                                </h3>
                                <div className="product-form-box">
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label className="form-label">Product Name</label>
                                            <input className="form-input" placeholder="Product name" value={productForm.name} onChange={(e) => setProductForm({ ...productForm, name: e.target.value })} />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Price (₹)</label>
                                            <input type="number" className="form-input" placeholder="0.00" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Description</label>
                                        <textarea className="form-textarea" placeholder="Product description..." value={productForm.description} onChange={(e) => setProductForm({ ...productForm, description: e.target.value })} rows="3" />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Product Image</label>
                                        <div className="image-upload-box-small">
                                            <input type="file" accept="image/*" onChange={handleProductImageUpload} className="file-input" id="product-upload" />
                                            <label htmlFor="product-upload" className="file-label">
                                                {productForm.imagePreview ? (
                                                    <img src={productForm.imagePreview} alt="Product preview" className="image-preview-small" />
                                                ) : (
                                                    <div className="upload-placeholder-small">
                                                        <Camera size={18} />
                                                        <span>Upload</span>
                                                    </div>
                                                )}
                                            </label>
                                        </div>
                                    </div>
                                    <button type="button" className="add-product-btn" onClick={addProduct}>
                                        <Plus size={16} /> Add Product
                                    </button>
                                </div>
                                {formData.products.length > 0 && (
                                    <div className="products-list">
                                        <h4>Added Products ({formData.products.length})</h4>
                                        {formData.products.map(product => (
                                            <div key={product.id} className="product-item">
                                                {product.imagePreview && <img src={product.imagePreview} alt={product.name} className="product-thumb" />}
                                                <div className="product-item-info">
                                                    <strong>{product.name}</strong>
                                                    {product.price && <span className="product-item-price">₹{product.price}</span>}
                                                </div>
                                                <button type="button" className="remove-btn" onClick={() => removeProduct(product.id)}>
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Contact Information */}
                            <div className="form-section">
                                <h3 className="form-section-title">
                                    <Phone size={20} /> Contact Information
                                </h3>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label">Email</label>
                                        <input name="contactEmail" type="email" className="form-input" placeholder="contact@business.com" value={formData.contactEmail} onChange={handleInputChange} />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Phone</label>
                                        <input name="contactPhone" className="form-input" placeholder="+91 ten digit no." value={formData.contactPhone} onChange={handleInputChange} />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Address</label>
                                    <input name="address" className="form-input" placeholder="123 Main Street, City, State" value={formData.address} onChange={handleInputChange} />
                                </div>
                                <div className="form-group">
                                    <label className="form-label">Social Media Links</label>
                                    <div className="social-inputs">
                                        <div className="input-with-icon">
                                            <Facebook size={18} />
                                            <input name="socialLinks.facebook" className="form-input-small" placeholder="Facebook URL" value={formData.socialLinks.facebook} onChange={handleInputChange} />
                                        </div>
                                        <div className="input-with-icon">
                                            <Instagram size={18} />
                                            <input name="socialLinks.instagram" className="form-input-small" placeholder="Instagram URL" value={formData.socialLinks.instagram} onChange={handleInputChange} />
                                        </div>
                                        <div className="input-with-icon">
                                            <Twitter size={18} />
                                            <input name="socialLinks.twitter" className="form-input-small" placeholder="Twitter URL" value={formData.socialLinks.twitter} onChange={handleInputChange} />
                                        </div>
                                        <div className="input-with-icon">
                                            <Linkedin size={18} />
                                            <input name="socialLinks.linkedin" className="form-input-small" placeholder="LinkedIn URL" value={formData.socialLinks.linkedin} onChange={handleInputChange} />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Design Customization */}
                            <div className="form-section">
                                <h3 className="form-section-title">
                                    <Palette size={20} /> Design Customization
                                </h3>
                                <div className="form-group">
                                    <label className="form-label">Choose Template</label>
                                    <div className="template-selector">
                                        <div className={`template-option ${selectedTemplate === 'modern' ? 'selected' : ''}`} onClick={() => setSelectedTemplate('modern')}>
                                            <div className="template-preview modern-preview"></div>
                                            <span>Modern</span>
                                        </div>
                                        <div className={`template-option ${selectedTemplate === 'minimal' ? 'selected' : ''}`} onClick={() => setSelectedTemplate('minimal')}>
                                            <div className="template-preview minimal-preview"></div>
                                            <span>Minimal</span>
                                        </div>
                                        <div className={`template-option ${selectedTemplate === 'bold' ? 'selected' : ''}`} onClick={() => setSelectedTemplate('bold')}>
                                            <div className="template-preview bold-preview"></div>
                                            <span>Bold</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-grid-3">
                                    <div className="form-group">
                                        <label className="form-label">Font Family</label>
                                        <select name="fontFamily" className="form-select" value={formData.fontFamily} onChange={handleInputChange}>
                                            <option value="Inter">Inter (Default)</option>
                                            <option value="Roboto">Roboto</option>
                                            <option value="Playfair">Playfair Display</option>
                                            <option value="Montserrat">Montserrat</option>
                                            <option value="Lato">Lato</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Font Size</label>
                                        <select name="fontSize" className="form-select" value={formData.fontSize} onChange={handleInputChange}>
                                            <option value="small">Small</option>
                                            <option value="medium">Medium (Default)</option>
                                            <option value="large">Large</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="form-grid">
                                    <div className="form-group">
                                        <label className="form-label">Primary Color</label>
                                        <div className="color-picker-wrapper">
                                            <input type="color" name="primaryColor" className="color-picker" value={formData.primaryColor} onChange={handleInputChange} />
                                            <span className="color-value">{formData.primaryColor}</span>
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Secondary Color</label>
                                        <div className="color-picker-wrapper">
                                            <input type="color" name="secondaryColor" className="color-picker" value={formData.secondaryColor} onChange={handleInputChange} />
                                            <span className="color-value">{formData.secondaryColor}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <button type="submit" className="create-website-btn">
                                <Rocket size={20} />
                                <span>Create Website</span>
                            </button>
                        </form>
                    </div>
                </div>
            ) : (
                <div className="website-preview-section" id="website-preview">
                    <div className="preview-controls">
                        <h2 className="preview-title">Your Website Preview</h2>
                        <div className="preview-actions">
                            <button className="edit-btn" onClick={handleEditWebsite}><Edit size={16} /> Edit</button>
                            <button className="download-btn" onClick={generateHTMLExport}><Download size={16} /> Download HTML</button>
                            <button className="publish-btn" onClick={() => alert('Publishing feature coming soon!')}><Globe size={16} /> Publish</button>
                        </div>
                    </div>
                    <div className="page-indicator">
                        <span>Currently viewing: <strong>{currentWebsitePage.toUpperCase()}</strong> page</span>
                    </div>
                    <div className="preview-container">
                        {selectedTemplate === 'modern' && <ModernTemplate data={formData} activePage={currentWebsitePage} />}
                        {selectedTemplate === 'minimal' && <MinimalTemplate data={formData} activePage={currentWebsitePage} />}
                        {selectedTemplate === 'bold' && <BoldTemplate data={formData} activePage={currentWebsitePage} />}
                    </div>
                </div>
            )}
        </div>
    );
};

export default WebsiteGenerator;