def get_lite_seo_strategy(business_type, target_audience, products="", unique_value=""):
    """
    Returns a rule-based SEO strategy based on business type and audience.
    """
    bt_lower = business_type.lower()
    ta_lower = target_audience.lower()
    prod_lower = products.lower()
    
    # Base strategy structure
    strategy = {
        "keywordAnalysis": [],
        "competitorInsights": [],
        "hashtagStrategy": {
            "niche": [],
            "medium": [],
            "viral": [
                {"tag": "#growth", "posts": "1M+"},
                {"tag": "#trending", "posts": "5M+"},
                {"tag": "#viral", "posts": "10M+"}
            ]
        },
        "contentHooks": {
            "predictedEngagement": "High",
            "hooks": []
        },
        "isLiteMode": True
    }

    # 1. INDUSTRY DETECTION
    industry = "General"
    if any(x in bt_lower for x in ["educat", "learn", "study", "code", "school", "course"]):
        industry = "Education"
    elif any(x in bt_lower for x in ["food", "restau", "cafe", "bakery", "eat", "drink"]):
        industry = "F&B"
    elif any(x in bt_lower for x in ["fashion", "cloth", "wear", "jewel", "style"]):
        industry = "Fashion"
    elif any(x in bt_lower for x in ["tech", "softwa", "app", "saas", "digital"]):
        industry = "Tech"
    elif any(x in bt_lower for x in ["health", "well", "yoga", "fit", "gym", "coach"]):
        industry = "Wellness"
    elif any(x in bt_lower for x in ["estate", "house", "proper", "rent", "home"]):
        industry = "RealEstate"

    # 2. KEYWORD GENERATION (Dynamic)
    main_kw = products.split(',')[0] if products else business_type
    strategy["keywordAnalysis"] = [
        {"keyword": f"{main_kw} {target_audience}", "searchVolume": "High", "difficulty": 35, "trend": "up"},
        {"keyword": f"best {main_kw} for {ta_lower}", "searchVolume": "Medium", "difficulty": 45, "trend": "up"},
        {"keyword": f"affordable {main_kw}", "searchVolume": "High", "difficulty": 55, "trend": "stable"},
        {"keyword": f"{business_type} near me", "searchVolume": "High", "difficulty": 65, "trend": "up"},
        {"keyword": f"{unique_value} {main_kw}", "searchVolume": "Low", "difficulty": 20, "trend": "up"}
    ]

    # 3. COMPETITOR & HASHTAG LOGIC
    clean_bt = business_type.replace(' ', '')
    clean_ta = target_audience.replace(' ', '')
    
    if industry == "Education":
        strategy["competitorInsights"] = [
            {"keyword": "online courses", "trend": "up", "winningFormat": "Video Tutorials", "trendingAudio": "Lo-fi Beats"},
            {"keyword": "skill building", "trend": "up", "winningFormat": "Infographics", "trendingAudio": "N/A"},
            {"keyword": "career growth", "trend": "stable", "winningFormat": "Case Studies", "trendingAudio": "N/A"}
        ]
        strategy["hashtagStrategy"]["niche"] = [{"tag": f"#{clean_bt}Study", "posts": "15k+"}, {"tag": "#LearnOnline", "posts": "100k+"}]
        strategy["contentHooks"]["hooks"] = [
            f"Master {main_kw} in just 30 days.",
            f"The only {business_type} guide you'll ever need for {ta_lower}.",
            f"Stop struggling with {prod_lower} and try this instead.",
            f"Why {unique_value} makes us the best choice for your learning journey."
        ]
    elif industry == "F&B":
        strategy["competitorInsights"] = [
            {"keyword": "local delivery", "trend": "up", "winningFormat": "Short Reels", "trendingAudio": "Upbeat Pop"},
            {"keyword": "healthy options", "trend": "up", "winningFormat": "Food Styling", "trendingAudio": "Ambient"},
            {"keyword": "dining experience", "trend": "stable", "winningFormat": "User Reviews", "trendingAudio": "N/A"}
        ]
        strategy["hashtagStrategy"]["niche"] = [{"tag": f"#{clean_bt}Eats", "posts": "50k+"}, {"tag": "#FoodieGram", "posts": "500k+"}]
        strategy["contentHooks"]["hooks"] = [
            f"POV: You just found the best {main_kw} in town.",
            f"Your search for the perfect {prod_lower} ends here.",
            f"The secret behind our {unique_value} revealed!",
            f"Tag a friend who needs to try this {business_type}."
        ]
    elif industry == "Fashion":
        strategy["competitorInsights"] = [
            {"keyword": "sustainable style", "trend": "up", "winningFormat": "Transition Reels", "trendingAudio": "Vibe House"},
            {"keyword": "outfit of the day", "trend": "up", "winningFormat": "High-res Photos", "trendingAudio": "N/A"},
            {"keyword": "seasonal trends", "trend": "stable", "winningFormat": "Lookbooks", "trendingAudio": "Pop"}
        ]
        strategy["hashtagStrategy"]["niche"] = [{"tag": f"#{clean_bt}Style", "posts": "30k+"}, {"tag": "#SustainableFashion", "posts": "1M+"}]
        strategy["contentHooks"]["hooks"] = [
            f"Upgrade your wardrobe with our {prod_lower}.",
            f"Why {unique_value} is changing the way we think about {business_type}.",
            f"Step up your style game with {main_kw}.",
            f"The perfect {business_type} for every {ta_lower}."
        ]
    elif industry == "Wellness":
        strategy["competitorInsights"] = [
            {"keyword": "mental health", "trend": "up", "winningFormat": "Calming Videos", "trendingAudio": "Nature Sounds"},
            {"keyword": "fitness routines", "trend": "stable", "winningFormat": "Workout Logs", "trendingAudio": "High Energy"},
            {"keyword": "holistic living", "trend": "up", "winningFormat": "Daily Tips", "trendingAudio": "N/A"}
        ]
        strategy["hashtagStrategy"]["niche"] = [{"tag": f"#{clean_bt}Health", "posts": "25k+"}, {"tag": "#MindfulLiving", "posts": "200k+"}]
        strategy["contentHooks"]["hooks"] = [
            f"Feeling stressed? Our {prod_lower} can help.",
            f"The {unique_value} approach to {business_type} you've been looking for.",
            f"Transform your life as a {ta_lower} with this simple habit.",
            f"Your daily dose of {main_kw} starts here."
        ]
    elif industry == "Tech":
        strategy["competitorInsights"] = [
            {"keyword": "automation tools", "trend": "up", "winningFormat": "Screen Recordings", "trendingAudio": "Futuristic"},
            {"keyword": "productivity hacks", "trend": "up", "winningFormat": "Listicles", "trendingAudio": "N/A"},
            {"keyword": "data security", "trend": "stable", "winningFormat": "Webinars", "trendingAudio": "N/A"}
        ]
        strategy["hashtagStrategy"]["niche"] = [{"tag": f"#{clean_bt}Tech", "posts": "10k+"}, {"tag": "#Innovation", "posts": "1M+"}]
        strategy["contentHooks"]["hooks"] = [
            f"Stop wasting time on manual {prod_lower}.",
            f"The {business_type} solution for {ta_lower} is finally here.",
            f"How our {unique_value} saves you hours every week.",
            f"Is your {main_kw} ready for the future?"
        ]
    else:
        # Generic Industry
        strategy["competitorInsights"] = [
            {"keyword": business_type, "trend": "up", "winningFormat": "Mixed Media", "trendingAudio": "Trending Pop"},
            {"keyword": "customer care", "trend": "stable", "winningFormat": "Q&A Sessions", "trendingAudio": "N/A"},
            {"keyword": "industry news", "trend": "up", "winningFormat": "News Snippets", "trendingAudio": "N/A"}
        ]
        strategy["hashtagStrategy"]["niche"] = [{"tag": f"#{clean_bt}", "posts": "5k+"}, {"tag": f"#{clean_ta}", "posts": "2k+"}]
        strategy["contentHooks"]["hooks"] = [
            f"Discover why people are talking about our {prod_lower}.",
            f"The {unique_value} difference in {business_type}.",
            f"Calling all {ta_lower}: You need to see this.",
            f"The ultimate {main_kw} experience."
        ]

    # Fill in categories if empty
    if not strategy["hashtagStrategy"]["medium"]:
        strategy["hashtagStrategy"]["medium"] = [
            {"tag": f"#{industry}Tips", "posts": "100k+"},
            {"tag": "#BusinessStrategy", "posts": "250k+"},
            {"tag": "#Marketing2024", "posts": "150k+"}
        ]

    return strategy
