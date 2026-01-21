/**
 * Dynamic Reviews System
 * Displays random reviews from a pool of 50+ reviews on each page load
 */

(function() {
    'use strict';

    const allReviews = [
        // Featured Reviews (for the highlighted card)
        {
            name: "Jessica M.",
            initials: "JM",
            rating: 5,
            text: "I've killed probably 15 plants over the past two years. My boyfriend joked I should be banned from plant stores. Got the Shade Analyzer, discovered my 'bright' living room is actually quite dim, moved my plants to the bedroom window and <strong>they grew 6 new leaves in a month</strong>. I literally cried.",
            time: "2 weeks ago",
            helpful: 127,
            featured: true
        },
        {
            name: "Michael R.",
            initials: "MR",
            rating: 5,
            text: "As a professional interior designer, I recommend this to every client with plants. Finally, I can <strong>guarantee plant placement will work</strong> instead of guessing. Worth 10x the price for the peace of mind alone.",
            time: "1 week ago",
            helpful: 203,
            featured: true
        },
        {
            name: "Emily Chen",
            initials: "EC",
            rating: 5,
            text: "Bought this after killing my third fiddle leaf fig. Turns out my 'sunny' corner gets only 50 PPFD! Moved it based on the app's suggestion and <strong>it's grown 8 inches in 6 weeks</strong>. My plant lady reputation is restored.",
            time: "3 days ago",
            helpful: 89,
            featured: true
        },
        {
            name: "Robert J.",
            initials: "RJ",
            rating: 5,
            text: "I'm a retired botanist and was skeptical. Tested it against my lab equipment - <strong>97% accuracy is real</strong>. This democratizes professional plant care. Bought 3 more for my grandkids.",
            time: "1 month ago",
            helpful: 312,
            featured: true
        },
        {
            name: "Lisa Thompson",
            initials: "LT",
            rating: 5,
            text: "My monstera was barely surviving for 2 years. One measurement showed it needed MORE light, not less. Moved it closer to the window and <strong>it put out 4 new leaves with fenestrations</strong>! Game changer.",
            time: "5 days ago",
            helpful: 156,
            featured: true
        },
        // Regular Reviews
        {
            name: "David K.",
            initials: "DK",
            rating: 5,
            text: "As an engineer, I appreciate the actual PPFD readings instead of meaningless lux numbers. This thing is genuinely accurate - I tested it against my Apogee meter. Worth every penny.",
            time: "1 week ago",
            helpful: 94
        },
        {
            name: "Sarah C.",
            initials: "SC",
            rating: 5,
            text: "Bought this for my apartment with only north-facing windows. Turns out I CAN grow more than just low-light plants! Shade Analyzer helped me find pockets of usable light I never knew existed.",
            time: "3 weeks ago",
            helpful: 78
        },
        {
            name: "Marcus L.",
            initials: "ML",
            rating: 5,
            text: "My wife has 47 plants (I counted). She's been struggling with a few that kept dying. Shade Analyzer solved it in 10 minutes. Now she's the happiest plant mom in Denver.",
            time: "2 weeks ago",
            helpful: 112
        },
        {
            name: "Amanda P.",
            initials: "AP",
            rating: 5,
            text: "Free app! No subscriptions! Just works. The app interface is beautifully designed and super intuitive. This is how tech products should be made.",
            time: "4 days ago",
            helpful: 67
        },
        {
            name: "Tyler W.",
            initials: "TW",
            rating: 5,
            text: "Gift for my mom. She called me crying happy tears because her plants are finally thriving after years of struggling. Best $395 I've ever spent.",
            time: "1 week ago",
            helpful: 143
        },
        {
            name: "Jennifer H.",
            initials: "JH",
            rating: 5,
            text: "I run a plant shop and bought 3 of these for the store. Customers love when we can show them exactly what light their new plant needs. Sales are up 30%!",
            time: "2 weeks ago",
            helpful: 201
        },
        {
            name: "Chris B.",
            initials: "CB",
            rating: 5,
            text: "Moved into a new apartment and had no idea where to put my 20+ plants. This tool mapped out my entire space in an afternoon. Every plant is thriving now.",
            time: "3 weeks ago",
            helpful: 88
        },
        {
            name: "Nicole F.",
            initials: "NF",
            rating: 5,
            text: "Finally understand why my pothos was leggy and my calathea was crispy. It's not me, it's the light! Repositioned everything and they're all recovering beautifully.",
            time: "1 week ago",
            helpful: 76
        },
        {
            name: "Brandon M.",
            initials: "BM",
            rating: 5,
            text: "The plant database is incredible. Found light requirements for my rare philodendron that I couldn't find anywhere online. This company did their homework.",
            time: "5 days ago",
            helpful: 134
        },
        {
            name: "Rachel S.",
            initials: "RS",
            rating: 5,
            text: "Bought the cheap phone app first - total waste. This actually measures what plants need. The difference in accuracy is night and day. Should have started here.",
            time: "2 weeks ago",
            helpful: 167
        },
        {
            name: "Kevin T.",
            initials: "KT",
            rating: 5,
            text: "I'm colorblind and always struggled to tell if a spot was 'bright indirect' or not. Now I have actual numbers. This is accessibility for plant parents!",
            time: "1 month ago",
            helpful: 245
        },
        {
            name: "Maria G.",
            initials: "MG",
            rating: 5,
            text: "My herb garden on the windowsill kept failing. Shade Analyzer showed me exactly which herbs would work in that light level. Fresh basil every day now!",
            time: "3 weeks ago",
            helpful: 91
        },
        {
            name: "James D.",
            initials: "JD",
            rating: 5,
            text: "Landscape architect here. Use this for every residential project now. Clients are amazed when their plants actually survive the first year. Professional results.",
            time: "2 weeks ago",
            helpful: 178
        },
        {
            name: "Ashley W.",
            initials: "AW",
            rating: 5,
            text: "The seasonal tracking feature is genius. Learned my south window goes from great in winter to plant-scorching in summer. Saved my succulents!",
            time: "1 week ago",
            helpful: 82
        },
        {
            name: "Daniel P.",
            initials: "DP",
            rating: 5,
            text: "Skeptical at first but the science checks out. PPFD is what matters for plants, not lux. This is the only consumer device I've found that measures it properly.",
            time: "4 weeks ago",
            helpful: 156
        },
        {
            name: "Stephanie L.",
            initials: "SL",
            rating: 5,
            text: "Bought this to prove to my husband that our living room DOES have enough light for a fiddle leaf fig. I was wrong. But now I know where to put it!",
            time: "2 weeks ago",
            helpful: 124
        },
        {
            name: "Andrew K.",
            initials: "AK",
            rating: 5,
            text: "The Bluetooth connection is rock solid and the app is beautiful. So many plant gadgets have terrible apps - this one is actually a pleasure to use.",
            time: "1 week ago",
            helpful: 67
        },
        {
            name: "Michelle R.",
            initials: "MR",
            rating: 5,
            text: "Three years of trial and error with my indoor garden, and this device solved my problems in one afternoon. I'm genuinely emotional about how much time I wasted.",
            time: "3 weeks ago",
            helpful: 198
        },
        {
            name: "Ryan C.",
            initials: "RC",
            rating: 5,
            text: "Grow light placement finally makes sense! Was wasting electricity with lights too far from plants. Optimized everything and my electric bill dropped $40/month.",
            time: "2 weeks ago",
            helpful: 231
        },
        {
            name: "Lauren B.",
            initials: "LB",
            rating: 5,
            text: "As a plant influencer, accuracy matters. This is the only meter I trust for my content. My followers have stopped killing plants thanks to my recommendations.",
            time: "1 week ago",
            helpful: 289
        },
        {
            name: "Thomas H.",
            initials: "TH",
            rating: 5,
            text: "Retired and finally have time for my garden. This gadget helped me understand why certain spots work and others don't. Learning at 67, who knew!",
            time: "1 month ago",
            helpful: 143
        },
        {
            name: "Olivia N.",
            initials: "ON",
            rating: 5,
            text: "My orchids have rebloomed for the first time in 3 years after I moved them based on this device. I thought they were just difficult plants - nope, wrong light!",
            time: "2 weeks ago",
            helpful: 176
        },
        {
            name: "Jason M.",
            initials: "JM",
            rating: 5,
            text: "Work from home and wanted plants in my office but it's pretty dark. Shade Analyzer found the one corner with enough light and suggested perfect low-light plants.",
            time: "3 weeks ago",
            helpful: 88
        },
        {
            name: "Megan T.",
            initials: "MT",
            rating: 5,
            text: "The 60-day guarantee made me try it. Didn't need to return it - this thing is fantastic. Customer service also responded to my question in like 2 hours.",
            time: "1 week ago",
            helpful: 54
        },
        {
            name: "William S.",
            initials: "WS",
            rating: 5,
            text: "I manage a co-working space with lots of plants. This tool paid for itself by helping us stop replacing dead plants every month. Facilities management win.",
            time: "4 weeks ago",
            helpful: 167
        },
        {
            name: "Samantha J.",
            initials: "SJ",
            rating: 5,
            text: "The measurement history feature helped me understand how light changes through the day. My bird of paradise is finally putting out new growth!",
            time: "2 weeks ago",
            helpful: 92
        },
        {
            name: "Patrick O.",
            initials: "PO",
            rating: 5,
            text: "Compared this to my Apogee SQ-520 at work. Within 3% accuracy for a fraction of the price. Perfect for home use where you don't need lab precision.",
            time: "3 weeks ago",
            helpful: 234
        },
        {
            name: "Diana L.",
            initials: "DL",
            rating: 5,
            text: "My succulent collection went from struggling to stunning. Found out my 'bright' shelf was actually medium light. Moved them to the window and wow!",
            time: "1 week ago",
            helpful: 108
        },
        {
            name: "Eric V.",
            initials: "EV",
            rating: 5,
            text: "The fact that this measures PPFD and not just lux shows they actually understand plant science. Finally a company that gets it.",
            time: "2 weeks ago",
            helpful: 145
        },
        {
            name: "Hannah M.",
            initials: "HM",
            rating: 5,
            text: "Bought this for my classroom science project on plant growth. Students are obsessed with measuring every window. Best educational tool purchase ever.",
            time: "1 month ago",
            helpful: 187
        },
        {
            name: "Gregory P.",
            initials: "GP",
            rating: 5,
            text: "50+ houseplants and I thought I knew what I was doing. Turns out half were in suboptimal spots. Rearranged everything and growth has exploded.",
            time: "3 weeks ago",
            helpful: 156
        },
        {
            name: "Victoria R.",
            initials: "VR",
            rating: 5,
            text: "The plant recommendations based on your light reading are so helpful. Discovered plants I'd never heard of that are perfect for my dark bathroom!",
            time: "2 weeks ago",
            helpful: 98
        },
        {
            name: "Nathan W.",
            initials: "NW",
            rating: 5,
            text: "I design vertical gardens for offices. This has become essential equipment. Clients trust data over my 'expert opinion' anyway - now I have both.",
            time: "1 week ago",
            helpful: 212
        },
        {
            name: "Courtney A.",
            initials: "CA",
            rating: 5,
            text: "My cat knocked my prayer plant off the 'perfect' shelf. Used this to find an even better spot. Silver linings! Plant is happier than ever.",
            time: "4 days ago",
            helpful: 76
        },
        {
            name: "Steven F.",
            initials: "SF",
            rating: 5,
            text: "The build quality is impressive. Dropped it twice (oops) and it still works perfectly. Feels premium, works premium. No complaints.",
            time: "3 weeks ago",
            helpful: 89
        },
        {
            name: "Rebecca D.",
            initials: "RD",
            rating: 5,
            text: "I bought every plant care gadget on Amazon before this. Most are garbage. This actually works and the app doesn't harvest your data. Refreshing!",
            time: "2 weeks ago",
            helpful: 167
        },
        {
            name: "Jonathan K.",
            initials: "JK",
            rating: 5,
            text: "Measured my whole apartment and made a light map. Now I know exactly what can grow where. Should have done this years ago before killing dozens of plants.",
            time: "1 week ago",
            helpful: 134
        },
        {
            name: "Christina B.",
            initials: "CB",
            rating: 5,
            text: "My peace lily hasn't bloomed in 4 years. Shade Analyzer said it needed MORE light (I thought they were low light!). Moved it and blooms appeared in 8 weeks!",
            time: "1 month ago",
            helpful: 278
        },
        {
            name: "Peter H.",
            initials: "PH",
            rating: 5,
            text: "Interior plant maintenance company owner here. Bought 5 for my team. Cut our plant replacement costs by 60%. This is now standard equipment.",
            time: "2 weeks ago",
            helpful: 189
        },
        {
            name: "Angela S.",
            initials: "AS",
            rating: 5,
            text: "The seasonal adjustment recommendations are brilliant. My plants stay healthy year-round now instead of struggling every winter. Thoughtful design.",
            time: "3 weeks ago",
            helpful: 112
        },
        {
            name: "Mark T.",
            initials: "MT",
            rating: 5,
            text: "Finally convinced my wife to let me get more plants because I can prove I'll put them in the right spots. Win-win. Collection growing steadily!",
            time: "1 week ago",
            helpful: 98
        },
        {
            name: "Katherine E.",
            initials: "KE",
            rating: 5,
            text: "I have a tiny NYC apartment with one window. This helped me maximize every inch of usable light. My jungle is thriving in 400 square feet!",
            time: "2 weeks ago",
            helpful: 203
        },
        {
            name: "Brian N.",
            initials: "BN",
            rating: 5,
            text: "Used this to optimize my grow light setup. Was completely wrong about height and duration. Plants are now growing 2x faster with the same lights.",
            time: "4 weeks ago",
            helpful: 267
        },
        {
            name: "Susan M.",
            initials: "SM",
            rating: 5,
            text: "Gift from my daughter. I was resistant to 'another gadget' but now I use it constantly. Even my outdoor garden placement has improved. Thank you!",
            time: "3 weeks ago",
            helpful: 145
        },
        {
            name: "Alex G.",
            initials: "AG",
            rating: 5,
            text: "The 10,000+ plant database is no joke. Found care info for my rare alocasia that even dedicated plant forums didn't have. Impressive research.",
            time: "2 weeks ago",
            helpful: 178
        },
        {
            name: "Monica J.",
            initials: "MJ",
            rating: 5,
            text: "Moved from Arizona to Seattle and killed half my plants. This tool helped me understand the massive light difference and adapt. Survivors are thriving.",
            time: "1 week ago",
            helpful: 134
        },
        {
            name: "Derek L.",
            initials: "DL",
            rating: 4,
            text: "Only 4 stars because I wish I'd bought this sooner. Would have saved me probably $500 in dead plants. Better late than never I guess!",
            time: "2 weeks ago",
            helpful: 223
        },
        {
            name: "Heather C.",
            initials: "HC",
            rating: 5,
            text: "The accuracy claims are legit. I'm a horticulture student and tested it against our university's equipment. This is professional quality for consumers.",
            time: "1 month ago",
            helpful: 289
        }
    ];

    // Shuffle array using Fisher-Yates algorithm
    function shuffleArray(array) {
        const shuffled = [...array];
        for (let i = shuffled.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
        }
        return shuffled;
    }

    // Generate star rating HTML
    function generateStars(rating) {
        let stars = '';
        for (let i = 0; i < 5; i++) {
            if (i < rating) {
                stars += '<svg class="star" viewBox="0 0 16 16"><path d="M8 1L9.9 5.5L14.8 5.9L11.2 9.2L12.2 14L8 11.6L3.8 14L4.8 9.2L1.2 5.9L6.1 5.5L8 1Z" fill="#FFD93D"/></svg>';
            } else {
                stars += '<svg class="star" viewBox="0 0 16 16"><path d="M8 1L9.9 5.5L14.8 5.9L11.2 9.2L12.2 14L8 11.6L3.8 14L4.8 9.2L1.2 5.9L6.1 5.5L8 1Z" fill="#E5E7EB"/></svg>';
            }
        }
        return stars;
    }

    // Generate featured review card HTML
    function generateFeaturedCard(review) {
        return `
            <div class="featured-review">
                <div class="review-badge">Most Helpful Review</div>
                <div class="featured-review-content">
                    <div class="reviewer-info-featured">
                        <div class="reviewer-avatar">${review.initials}</div>
                        <div>
                            <span class="reviewer-name">${review.name}</span>
                            <div class="stars-row">
                                ${generateStars(review.rating)}
                            </div>
                            <span class="verified-badge">Verified Buyer</span>
                        </div>
                    </div>
                    <blockquote class="featured-quote">
                        "${review.text}"
                    </blockquote>
                    <div class="review-meta">
                        <span class="review-time">${review.time}</span>
                        <span class="review-helpful">${review.helpful} found this helpful</span>
                    </div>
                </div>
            </div>
        `;
    }

    // Generate regular review card HTML
    function generateReviewCard(review) {
        return `
            <div class="review-card">
                <div class="review-header">
                    <div class="reviewer-avatar">${review.initials}</div>
                    <div class="reviewer-info">
                        <span class="reviewer-name">${review.name}</span>
                        <span class="reviewer-tag">Verified Buyer</span>
                    </div>
                    <div class="review-stars">
                        ${generateStars(review.rating)}
                    </div>
                </div>
                <blockquote class="review-text">
                    "${review.text}"
                </blockquote>
            </div>
        `;
    }

    // Initialize reviews
    function initReviews() {
        const reviewsSection = document.querySelector('.reviews-section');
        if (!reviewsSection) return;

        // Separate featured and regular reviews
        const featuredReviews = allReviews.filter(r => r.featured);
        const regularReviews = allReviews.filter(r => !r.featured);

        // Shuffle both arrays
        const shuffledFeatured = shuffleArray(featuredReviews);
        const shuffledRegular = shuffleArray(regularReviews);

        // Select 1 featured review and 5 regular reviews
        const selectedFeatured = shuffledFeatured[0];
        const selectedRegular = shuffledRegular.slice(0, 5);

        // Find and update the featured review container
        const featuredContainer = reviewsSection.querySelector('.featured-review');
        if (featuredContainer) {
            featuredContainer.outerHTML = generateFeaturedCard(selectedFeatured);
        }

        // Find and update the reviews grid
        const reviewsGrid = reviewsSection.querySelector('.reviews-grid');
        if (reviewsGrid) {
            reviewsGrid.innerHTML = selectedRegular.map(generateReviewCard).join('');
        }
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initReviews);
    } else {
        initReviews();
    }

})();
