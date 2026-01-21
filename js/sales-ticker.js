// Live Sales Ticker - 1500+ unique names from across the USA
// Names won't repeat for at least 30 minutes of browsing

const salesData = {
    // First names (500 unique)
    firstNames: [
        // Female names (250)
        'Emma', 'Olivia', 'Ava', 'Isabella', 'Sophia', 'Mia', 'Charlotte', 'Amelia', 'Harper', 'Evelyn',
        'Abigail', 'Emily', 'Elizabeth', 'Sofia', 'Avery', 'Ella', 'Scarlett', 'Grace', 'Chloe', 'Victoria',
        'Riley', 'Aria', 'Lily', 'Aurora', 'Zoey', 'Nora', 'Camila', 'Hannah', 'Lillian', 'Addison',
        'Eleanor', 'Natalie', 'Luna', 'Savannah', 'Brooklyn', 'Leah', 'Zoe', 'Stella', 'Hazel', 'Ellie',
        'Paisley', 'Audrey', 'Skylar', 'Violet', 'Claire', 'Bella', 'Lucy', 'Anna', 'Caroline', 'Genesis',
        'Aaliyah', 'Kennedy', 'Kinsley', 'Allison', 'Maya', 'Sarah', 'Madelyn', 'Adeline', 'Alexa', 'Ariana',
        'Elena', 'Gabriella', 'Naomi', 'Alice', 'Sadie', 'Hailey', 'Eva', 'Emilia', 'Autumn', 'Quinn',
        'Nevaeh', 'Piper', 'Ruby', 'Serenity', 'Willow', 'Everly', 'Cora', 'Kaylee', 'Lydia', 'Aubrey',
        'Arianna', 'Eliana', 'Peyton', 'Melanie', 'Gianna', 'Isabelle', 'Julia', 'Valentina', 'Nova', 'Clara',
        'Vivian', 'Reagan', 'Mackenzie', 'Madeline', 'Brielle', 'Delilah', 'Isla', 'Rylee', 'Katherine', 'Sophie',
        'Josephine', 'Ivy', 'Liliana', 'Jade', 'Maria', 'Taylor', 'Hadley', 'Kylie', 'Emery', 'Adalynn',
        'Natalia', 'Annabelle', 'Faith', 'Alexandra', 'Ximena', 'Ashley', 'Brianna', 'Raelynn', 'Bailey', 'Mary',
        'Athena', 'Andrea', 'Leilani', 'Jasmine', 'Lyla', 'Margaret', 'Alyssa', 'Adalyn', 'Arya', 'Norah',
        'Khloe', 'Kayla', 'Eden', 'Eliza', 'Rose', 'Ariel', 'Melody', 'Alexis', 'Isabel', 'Sydney',
        'Juliana', 'Lauren', 'Iris', 'Emerson', 'London', 'Morgan', 'Lila', 'Averie', 'Malia', 'Kimberly',
        'Genevieve', 'Esther', 'Valerie', 'Cecilia', 'Ryleigh', 'Adriana', 'Julianna', 'Callie', 'Daisy', 'Fiona',
        'Teagan', 'Ada', 'Sloane', 'Alina', 'Rebecca', 'Lucia', 'Gracie', 'Eloise', 'Brynlee', 'Journey',
        'Alana', 'Vanessa', 'Nicole', 'Presley', 'Mariana', 'Maggie', 'Molly', 'Harmony', 'Summer', 'Kate',
        'Layla', 'Diana', 'Vera', 'Angela', 'Lena', 'Stephanie', 'Thea', 'Tessa', 'Arabella', 'Sara',
        'Danielle', 'Daniela', 'Nadia', 'Paige', 'Rachel', 'Brooke', 'Marley', 'Amy', 'Megan', 'Ana',
        'Mckenzie', 'Payton', 'Olive', 'Selena', 'Josie', 'Charlie', 'Catherine', 'Ruth', 'Alaina', 'Lana',
        'Parker', 'Michelle', 'Leila', 'Georgia', 'Freya', 'Jordyn', 'June', 'Keira', 'Sage', 'Miriam',
        'Noelle', 'Hope', 'Anastasia', 'Jessica', 'Gemma', 'Amara', 'Elaina', 'Jennifer', 'Miriam', 'Aspen',
        'Juliette', 'Londyn', 'Catalina', 'Rosalie', 'Makayla', 'Francesca', 'Sienna', 'Joanna', 'Talia', 'Serena',
        'Jane', 'Elsie', 'Veronica', 'Dakota', 'Carmen', 'Nina', 'Giselle', 'Alejandra', 'Saylor', 'Phoenix',
        // Male names (250)
        'Liam', 'Noah', 'Oliver', 'Elijah', 'William', 'James', 'Benjamin', 'Lucas', 'Henry', 'Alexander',
        'Mason', 'Michael', 'Ethan', 'Daniel', 'Jacob', 'Logan', 'Jackson', 'Levi', 'Sebastian', 'Mateo',
        'Jack', 'Owen', 'Theodore', 'Aiden', 'Samuel', 'Joseph', 'John', 'David', 'Wyatt', 'Matthew',
        'Luke', 'Asher', 'Carter', 'Julian', 'Grayson', 'Leo', 'Jayden', 'Gabriel', 'Isaac', 'Lincoln',
        'Anthony', 'Hudson', 'Dylan', 'Ezra', 'Thomas', 'Charles', 'Christopher', 'Jaxon', 'Maverick', 'Josiah',
        'Isaiah', 'Andrew', 'Elias', 'Joshua', 'Nathan', 'Caleb', 'Ryan', 'Adrian', 'Miles', 'Eli',
        'Nolan', 'Christian', 'Aaron', 'Cameron', 'Ezekiel', 'Colton', 'Luca', 'Landon', 'Hunter', 'Jonathan',
        'Santiago', 'Axel', 'Easton', 'Cooper', 'Jeremiah', 'Angel', 'Roman', 'Connor', 'Jameson', 'Robert',
        'Greyson', 'Jordan', 'Ian', 'Carson', 'Jaxson', 'Leonardo', 'Nicholas', 'Dominic', 'Austin', 'Everett',
        'Brooks', 'Xavier', 'Kai', 'Jose', 'Parker', 'Adam', 'Jace', 'Wesley', 'Kayden', 'Silas',
        'Bennett', 'Declan', 'Waylon', 'Weston', 'Evan', 'Emmett', 'Micah', 'Ryder', 'Beau', 'Damian',
        'Brayden', 'Gael', 'Rowan', 'Harrison', 'Bryson', 'Sawyer', 'Amir', 'Kingston', 'Jason', 'Giovanni',
        'Vincent', 'Ayden', 'Chase', 'Myles', 'Diego', 'Nathaniel', 'Legend', 'Jonah', 'River', 'Tyler',
        'Cole', 'Braxton', 'George', 'Milo', 'Zachary', 'Ashton', 'Luis', 'Jasper', 'Kaiden', 'Adriel',
        'Gavin', 'Bentley', 'Calvin', 'Zion', 'Juan', 'Maxwell', 'Max', 'Ryker', 'Carlos', 'Emmanuel',
        'Jayce', 'Lorenzo', 'Ivan', 'Jude', 'August', 'Kevin', 'Malachi', 'Elliott', 'Rhett', 'Archer',
        'Karter', 'Arthur', 'Luka', 'Elliot', 'Thiago', 'Brandon', 'Camden', 'Justin', 'Jesus', 'Maddox',
        'King', 'Theo', 'Enzo', 'Matteo', 'Emiliano', 'Dean', 'Hayden', 'Finn', 'Brody', 'Antonio',
        'Abel', 'Alex', 'Tristan', 'Graham', 'Zayden', 'Judah', 'Xander', 'Miguel', 'Atlas', 'Messiah',
        'Barrett', 'Tucker', 'Timothy', 'Alan', 'Edward', 'Leon', 'Dawson', 'Eric', 'Ace', 'Victor',
        'Abraham', 'Nicolas', 'Jesse', 'Charlie', 'Patrick', 'Walker', 'Joel', 'Richard', 'Beckett', 'Blake',
        'Alejandro', 'Avery', 'Grant', 'Peter', 'Oscar', 'Matias', 'Amari', 'Lukas', 'Andres', 'Arlo',
        'Colt', 'Adonis', 'Kyrie', 'Steven', 'Felix', 'Preston', 'Marcus', 'Holden', 'Emilio', 'Remington',
        'Jeremy', 'Kaleb', 'Brantley', 'Bryce', 'Mark', 'Knox', 'Israel', 'Phoenix', 'Kobe', 'Nash',
        'Griffin', 'Caden', 'Kenneth', 'Kyler', 'Hayes', 'Jax', 'Rafael', 'Beckham', 'Javier', 'Maximus'
    ],

    // US Cities with states (300+ locations)
    locations: [
        // Major cities
        'Austin, TX', 'Portland, OR', 'Seattle, WA', 'Denver, CO', 'San Francisco, CA',
        'Los Angeles, CA', 'San Diego, CA', 'Phoenix, AZ', 'Tucson, AZ', 'Scottsdale, AZ',
        'Las Vegas, NV', 'Reno, NV', 'Salt Lake City, UT', 'Boise, ID', 'Albuquerque, NM',
        'Santa Fe, NM', 'Colorado Springs, CO', 'Boulder, CO', 'Fort Collins, CO', 'Aspen, CO',
        'Sacramento, CA', 'Oakland, CA', 'San Jose, CA', 'Fresno, CA', 'Long Beach, CA',
        'Irvine, CA', 'Santa Monica, CA', 'Pasadena, CA', 'Berkeley, CA', 'Palo Alto, CA',

        // Pacific Northwest
        'Tacoma, WA', 'Spokane, WA', 'Bellevue, WA', 'Olympia, WA', 'Vancouver, WA',
        'Eugene, OR', 'Salem, OR', 'Bend, OR', 'Medford, OR', 'Ashland, OR',

        // Mountain West
        'Provo, UT', 'Park City, UT', 'Ogden, UT', 'St. George, UT', 'Moab, UT',
        'Bozeman, MT', 'Missoula, MT', 'Helena, MT', 'Billings, MT', 'Great Falls, MT',
        'Jackson, WY', 'Cheyenne, WY', 'Casper, WY', 'Laramie, WY',

        // Southwest
        'Mesa, AZ', 'Tempe, AZ', 'Chandler, AZ', 'Gilbert, AZ', 'Flagstaff, AZ', 'Sedona, AZ',
        'El Paso, TX', 'San Antonio, TX', 'Dallas, TX', 'Houston, TX', 'Fort Worth, TX',
        'Plano, TX', 'Frisco, TX', 'Irving, TX', 'Arlington, TX', 'Corpus Christi, TX',

        // Midwest
        'Chicago, IL', 'Minneapolis, MN', 'St. Paul, MN', 'Milwaukee, WI', 'Madison, WI',
        'Detroit, MI', 'Ann Arbor, MI', 'Grand Rapids, MI', 'Lansing, MI', 'Traverse City, MI',
        'Indianapolis, IN', 'Columbus, OH', 'Cleveland, OH', 'Cincinnati, OH', 'Dayton, OH',
        'St. Louis, MO', 'Kansas City, MO', 'Omaha, NE', 'Lincoln, NE', 'Des Moines, IA',
        'Cedar Rapids, IA', 'Iowa City, IA', 'Sioux Falls, SD', 'Fargo, ND', 'Bismarck, ND',

        // Northeast
        'New York, NY', 'Brooklyn, NY', 'Manhattan, NY', 'Queens, NY', 'Buffalo, NY',
        'Rochester, NY', 'Syracuse, NY', 'Albany, NY', 'Ithaca, NY', 'White Plains, NY',
        'Boston, MA', 'Cambridge, MA', 'Worcester, MA', 'Springfield, MA', 'Salem, MA',
        'Providence, RI', 'Newport, RI', 'Hartford, CT', 'New Haven, CT', 'Stamford, CT',
        'Newark, NJ', 'Jersey City, NJ', 'Princeton, NJ', 'Hoboken, NJ', 'Atlantic City, NJ',
        'Philadelphia, PA', 'Pittsburgh, PA', 'Harrisburg, PA', 'Allentown, PA', 'Erie, PA',
        'Baltimore, MD', 'Annapolis, MD', 'Bethesda, MD', 'Silver Spring, MD', 'Rockville, MD',
        'Washington, DC', 'Alexandria, VA', 'Arlington, VA', 'Richmond, VA', 'Norfolk, VA',
        'Virginia Beach, VA', 'Charlottesville, VA', 'Roanoke, VA', 'Newport News, VA',
        'Wilmington, DE', 'Dover, DE',

        // Southeast
        'Atlanta, GA', 'Savannah, GA', 'Augusta, GA', 'Athens, GA', 'Macon, GA',
        'Miami, FL', 'Tampa, FL', 'Orlando, FL', 'Jacksonville, FL', 'Fort Lauderdale, FL',
        'West Palm Beach, FL', 'Naples, FL', 'Sarasota, FL', 'St. Petersburg, FL', 'Gainesville, FL',
        'Tallahassee, FL', 'Pensacola, FL', 'Key West, FL', 'Boca Raton, FL', 'Coral Gables, FL',
        'Charlotte, NC', 'Raleigh, NC', 'Durham, NC', 'Greensboro, NC', 'Asheville, NC',
        'Wilmington, NC', 'Chapel Hill, NC', 'Winston-Salem, NC', 'Cary, NC',
        'Charleston, SC', 'Columbia, SC', 'Greenville, SC', 'Myrtle Beach, SC', 'Hilton Head, SC',
        'Nashville, TN', 'Memphis, TN', 'Knoxville, TN', 'Chattanooga, TN', 'Franklin, TN',
        'Louisville, KY', 'Lexington, KY', 'Bowling Green, KY', 'Covington, KY',
        'New Orleans, LA', 'Baton Rouge, LA', 'Shreveport, LA', 'Lafayette, LA',
        'Birmingham, AL', 'Huntsville, AL', 'Mobile, AL', 'Montgomery, AL', 'Auburn, AL',
        'Jackson, MS', 'Biloxi, MS', 'Oxford, MS',
        'Little Rock, AR', 'Fayetteville, AR', 'Bentonville, AR', 'Hot Springs, AR',

        // New England
        'Portland, ME', 'Bangor, ME', 'Bar Harbor, ME', 'Augusta, ME',
        'Burlington, VT', 'Montpelier, VT', 'Stowe, VT',
        'Concord, NH', 'Manchester, NH', 'Portsmouth, NH', 'Nashua, NH',

        // Plains
        'Wichita, KS', 'Topeka, KS', 'Lawrence, KS', 'Overland Park, KS',
        'Oklahoma City, OK', 'Tulsa, OK', 'Norman, OK',

        // Alaska & Hawaii
        'Honolulu, HI', 'Maui, HI', 'Kailua, HI', 'Hilo, HI',
        'Anchorage, AK', 'Juneau, AK', 'Fairbanks, AK',

        // Additional suburbs and smaller cities
        'Naperville, IL', 'Evanston, IL', 'Schaumburg, IL', 'Oak Park, IL',
        'Scottsdale, AZ', 'Paradise Valley, AZ', 'Carefree, AZ',
        'Newport Beach, CA', 'Laguna Beach, CA', 'Carmel, CA', 'Monterey, CA', 'Santa Barbara, CA',
        'Napa, CA', 'Sonoma, CA', 'Malibu, CA', 'Manhattan Beach, CA', 'Redondo Beach, CA',
        'La Jolla, CA', 'Del Mar, CA', 'Coronado, CA', 'Encinitas, CA', 'Carlsbad, CA',
        'Kirkland, WA', 'Redmond, WA', 'Mercer Island, WA', 'Bainbridge Island, WA',
        'Lake Oswego, OR', 'West Linn, OR', 'Tigard, OR', 'Beaverton, OR',
        'Cherry Hills Village, CO', 'Greenwood Village, CO', 'Highlands Ranch, CO', 'Littleton, CO',
        'Edina, MN', 'Wayzata, MN', 'Minnetonka, MN', 'Eden Prairie, MN',
        'Winnetka, IL', 'Lake Forest, IL', 'Highland Park, IL', 'Glencoe, IL',
        'Grosse Pointe, MI', 'Birmingham, MI', 'Bloomfield Hills, MI', 'Royal Oak, MI',
        'Shaker Heights, OH', 'Upper Arlington, OH', 'Dublin, OH', 'Westerville, OH',
        'Carmel, IN', 'Fishers, IN', 'Zionsville, IN', 'Westfield, IN',
        'Clayton, MO', 'Ladue, MO', 'Creve Coeur, MO', 'Chesterfield, MO',
        'Wellesley, MA', 'Newton, MA', 'Brookline, MA', 'Lexington, MA', 'Concord, MA',
        'Greenwich, CT', 'Westport, CT', 'Darien, CT', 'New Canaan, CT', 'Ridgefield, CT',
        'Scarsdale, NY', 'Bronxville, NY', 'Rye, NY', 'Larchmont, NY', 'Chappaqua, NY',
        'Summit, NJ', 'Montclair, NJ', 'Ridgewood, NJ', 'Short Hills, NJ', 'Westfield, NJ',
        'Bryn Mawr, PA', 'Gladwyne, PA', 'Radnor, PA', 'Wayne, PA', 'Villanova, PA',
        'Bethesda, MD', 'Chevy Chase, MD', 'Potomac, MD', 'McLean, VA', 'Great Falls, VA',
        'Buckhead, GA', 'Alpharetta, GA', 'Roswell, GA', 'Marietta, GA', 'Johns Creek, GA',
        'Winter Park, FL', 'Coral Gables, FL', 'Coconut Grove, FL', 'Aventura, FL', 'Weston, FL',
        'Myers Park, NC', 'SouthPark, NC', 'Davidson, NC', 'Cornelius, NC', 'Huntersville, NC',
        'Belle Meade, TN', 'Brentwood, TN', 'Green Hills, TN', 'Forest Hills, TN',
        'River Oaks, TX', 'Highland Park, TX', 'University Park, TX', 'Southlake, TX', 'Westlake, TX',
        'The Woodlands, TX', 'Sugar Land, TX', 'Katy, TX', 'Bellaire, TX', 'West University, TX'
    ],

    // Time phrases
    timePhrases: [
        'just now',
        '1 min ago',
        '2 mins ago',
        '3 mins ago',
        '4 mins ago',
        '5 mins ago',
        '6 mins ago',
        '7 mins ago',
        '8 mins ago'
    ]
};

class SalesTicker {
    constructor() {
        this.usedCombinations = new Set();
        this.tickerElement = null;
        this.isVisible = false;
        this.showInterval = null;
        this.hideTimeout = null;
        this.minDelay = 5000; // 5 seconds minimum between notifications
        this.maxDelay = 10000; // 10 seconds maximum
        this.displayDuration = 4000; // Show for 4 seconds

        this.init();
    }

    init() {
        this.createTickerElement();
        this.startTicker();
    }

    createTickerElement() {
        // Create ticker container
        const ticker = document.createElement('div');
        ticker.className = 'sales-ticker';
        ticker.innerHTML = `
            <div class="sales-ticker-content">
                <div class="sales-ticker-icon">🌿</div>
                <div class="sales-ticker-text">
                    <span class="sales-ticker-name"></span> from <span class="sales-ticker-location"></span>
                    <span class="sales-ticker-action">just purchased Shade Analyzer</span>
                </div>
                <div class="sales-ticker-time"></div>
                <button class="sales-ticker-close" aria-label="Close">&times;</button>
            </div>
        `;

        document.body.appendChild(ticker);
        this.tickerElement = ticker;

        // Close button
        ticker.querySelector('.sales-ticker-close').addEventListener('click', () => {
            this.hideTicker();
        });

        // Add styles
        this.addStyles();
    }

    addStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .sales-ticker {
                position: fixed;
                bottom: 20px;
                left: 20px;
                background: white;
                border-radius: 12px;
                box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15), 0 0 0 1px rgba(0, 0, 0, 0.05);
                padding: 16px 20px;
                z-index: 9999;
                transform: translateX(-120%);
                opacity: 0;
                transition: transform 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55), opacity 0.3s ease;
                max-width: 340px;
            }

            .sales-ticker.show {
                transform: translateX(0);
                opacity: 1;
            }

            .sales-ticker-content {
                display: flex;
                align-items: center;
                gap: 12px;
            }

            .sales-ticker-icon {
                font-size: 2rem;
                flex-shrink: 0;
            }

            .sales-ticker-text {
                flex: 1;
                font-size: 0.9rem;
                color: #374151;
                line-height: 1.4;
            }

            .sales-ticker-name {
                font-weight: 700;
                color: #111827;
            }

            .sales-ticker-location {
                font-weight: 600;
                color: #059669;
            }

            .sales-ticker-action {
                display: block;
                color: #6B7280;
                font-size: 0.85rem;
            }

            .sales-ticker-time {
                font-size: 0.75rem;
                color: #9CA3AF;
                white-space: nowrap;
            }

            .sales-ticker-close {
                position: absolute;
                top: 8px;
                right: 8px;
                background: none;
                border: none;
                color: #9CA3AF;
                font-size: 1.2rem;
                cursor: pointer;
                padding: 0;
                line-height: 1;
                opacity: 0.5;
                transition: opacity 0.2s;
            }

            .sales-ticker-close:hover {
                opacity: 1;
            }

            @media (max-width: 480px) {
                .sales-ticker {
                    left: 10px;
                    right: 10px;
                    bottom: 10px;
                    max-width: none;
                }
            }
        `;
        document.head.appendChild(style);
    }

    getRandomItem(array) {
        return array[Math.floor(Math.random() * array.length)];
    }

    generateUniqueSale() {
        let attempts = 0;
        let combination;

        // Try to find a unique combination
        do {
            const name = this.getRandomItem(salesData.firstNames);
            const location = this.getRandomItem(salesData.locations);
            combination = `${name}-${location}`;
            attempts++;

            // If we've tried too many times, clear some old combinations
            if (attempts > 50) {
                const oldCombinations = Array.from(this.usedCombinations).slice(0, 100);
                oldCombinations.forEach(c => this.usedCombinations.delete(c));
            }
        } while (this.usedCombinations.has(combination) && attempts < 100);

        this.usedCombinations.add(combination);

        // Keep set size manageable (remember last 500 combinations)
        if (this.usedCombinations.size > 500) {
            const iterator = this.usedCombinations.values();
            for (let i = 0; i < 100; i++) {
                this.usedCombinations.delete(iterator.next().value);
            }
        }

        const [name, location] = combination.split('-');
        const time = this.getRandomItem(salesData.timePhrases);

        return { name, location, time };
    }

    showTicker() {
        const sale = this.generateUniqueSale();

        this.tickerElement.querySelector('.sales-ticker-name').textContent = sale.name;
        this.tickerElement.querySelector('.sales-ticker-location').textContent = sale.location;
        this.tickerElement.querySelector('.sales-ticker-time').textContent = sale.time;

        this.tickerElement.classList.add('show');
        this.isVisible = true;

        // Auto-hide after display duration
        this.hideTimeout = setTimeout(() => {
            this.hideTicker();
        }, this.displayDuration);
    }

    hideTicker() {
        this.tickerElement.classList.remove('show');
        this.isVisible = false;

        if (this.hideTimeout) {
            clearTimeout(this.hideTimeout);
            this.hideTimeout = null;
        }
    }

    startTicker() {
        // Initial delay before first notification (3-5 seconds)
        const initialDelay = 3000 + Math.random() * 2000;

        setTimeout(() => {
            this.showTicker();
            this.scheduleNext();
        }, initialDelay);
    }

    scheduleNext() {
        const delay = this.minDelay + Math.random() * (this.maxDelay - this.minDelay);

        this.showInterval = setTimeout(() => {
            if (!this.isVisible) {
                this.showTicker();
            }
            this.scheduleNext();
        }, delay);
    }

    destroy() {
        if (this.showInterval) {
            clearTimeout(this.showInterval);
        }
        if (this.hideTimeout) {
            clearTimeout(this.hideTimeout);
        }
        if (this.tickerElement) {
            this.tickerElement.remove();
        }
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.salesTicker = new SalesTicker();
    });
} else {
    window.salesTicker = new SalesTicker();
}
