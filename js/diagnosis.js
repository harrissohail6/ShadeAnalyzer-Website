/**
 * Shade Analyzer - Plant Diagnosis Tool
 * Interactive symptom checker for plant light issues
 */

(function() {
    'use strict';

    // DOM Elements
    const plantSearch = document.getElementById('plantSearch');
    const leafSymptoms = document.getElementById('leafSymptoms');
    const growthSymptoms = document.getElementById('growthSymptoms');
    const lightSituation = document.getElementById('lightSituation');
    const diagnoseBtn = document.getElementById('diagnoseBtn');
    const resultsContainer = document.getElementById('diagnosisResults');

    // State
    let selectedSymptoms = {
        leaf: [],
        growth: [],
        light: null
    };

    // Common plants database for autocomplete
    const commonPlants = [
        'Monstera', 'Pothos', 'Snake Plant', 'Fiddle Leaf Fig', 'Peace Lily',
        'Spider Plant', 'ZZ Plant', 'Rubber Plant', 'Philodendron', 'Calathea',
        'Dracaena', 'Aloe Vera', 'Jade Plant', 'Boston Fern', 'English Ivy',
        'Chinese Evergreen', 'Bird of Paradise', 'String of Pearls', 'Succulent',
        'Cactus', 'Orchid', 'African Violet', 'Begonia', 'Croton', 'Dieffenbachia',
        'Ficus', 'Palm', 'Peperomia', 'Pilea', 'Prayer Plant', 'Schefflera',
        'Hoya', 'Alocasia', 'Anthurium', 'Aglaonema', 'Tradescantia', 'Maranta'
    ];

    // Diagnosis knowledge base
    const diagnosisKnowledge = {
        lowLight: {
            symptoms: ['leggy', 'leaning', 'pale', 'slow-growth', 'small-leaves', 'lost-variegation', 'no-flowers'],
            title: 'Light Deficiency Detected',
            icon: '🌙',
            description: 'Based on your symptoms, your plant is likely not getting enough light.',
            recommendations: [
                'Move your plant closer to a window or brighter location',
                'Consider a grow light supplement for darker spaces',
                'Rotate your plant weekly for even growth',
                'Clean leaves regularly to maximize light absorption'
            ],
            ppfdNote: 'Your plant likely needs at least 100-200 PPFD for healthy growth.'
        },
        tooMuchLight: {
            symptoms: ['brown-tips', 'crispy', 'yellowing', 'dark-spots'],
            title: 'Possible Light Burn',
            icon: '☀️',
            description: 'Some symptoms suggest your plant might be getting too much direct light.',
            recommendations: [
                'Move plant away from direct sunlight',
                'Use sheer curtains to filter harsh light',
                'Check if leaves are hot to touch during peak sun',
                'Gradually acclimate plants to new light conditions'
            ],
            ppfdNote: 'Your plant might be receiving over 500 PPFD, which can be too intense for many houseplants.'
        },
        waterIssue: {
            symptoms: ['yellowing', 'dropping', 'crispy', 'brown-tips'],
            title: 'Possible Watering Issue',
            icon: '💧',
            description: 'While light could be a factor, some symptoms also point to watering problems.',
            recommendations: [
                'Check soil moisture before watering',
                'Ensure pot has proper drainage',
                'Adjust watering frequency to your light levels',
                'Consider that low light = less water needed'
            ],
            ppfdNote: 'Light and water are connected - proper light measurement helps you water correctly.'
        }
    };

    // Initialize
    function init() {
        if (!diagnoseBtn) return;

        setupSymptomChips();
        setupLightChips();
        setupDiagnoseButton();
        setupPlantSearch();
    }

    // Setup symptom chip selection
    function setupSymptomChips() {
        const allChips = document.querySelectorAll('.symptom-chip');

        allChips.forEach(chip => {
            chip.addEventListener('click', function() {
                this.classList.toggle('selected');
                updateSelectedSymptoms();
            });
        });
    }

    // Setup light situation selection (single select)
    function setupLightChips() {
        const lightChips = document.querySelectorAll('.light-chip');

        lightChips.forEach(chip => {
            chip.addEventListener('click', function() {
                // Remove selected from all
                lightChips.forEach(c => c.classList.remove('selected'));
                // Add to clicked
                this.classList.add('selected');
                selectedSymptoms.light = this.dataset.light;
            });
        });
    }

    // Update selected symptoms state
    function updateSelectedSymptoms() {
        selectedSymptoms.leaf = Array.from(
            leafSymptoms.querySelectorAll('.symptom-chip.selected')
        ).map(chip => chip.dataset.symptom);

        selectedSymptoms.growth = Array.from(
            growthSymptoms.querySelectorAll('.symptom-chip.selected')
        ).map(chip => chip.dataset.symptom);
    }

    // Setup diagnose button
    function setupDiagnoseButton() {
        diagnoseBtn.addEventListener('click', performDiagnosis);
    }

    // Plant search autocomplete
    function setupPlantSearch() {
        if (!plantSearch) return;

        let autocompleteList = null;

        plantSearch.addEventListener('input', function() {
            const value = this.value.toLowerCase();

            // Remove existing autocomplete
            if (autocompleteList) {
                autocompleteList.remove();
            }

            if (value.length < 2) return;

            const matches = commonPlants.filter(plant =>
                plant.toLowerCase().includes(value)
            ).slice(0, 5);

            if (matches.length === 0) return;

            autocompleteList = document.createElement('div');
            autocompleteList.className = 'plant-autocomplete';
            autocompleteList.style.cssText = `
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background: white;
                border: 2px solid var(--green-400);
                border-top: none;
                border-radius: 0 0 12px 12px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                z-index: 100;
                max-height: 200px;
                overflow-y: auto;
            `;

            matches.forEach(plant => {
                const item = document.createElement('div');
                item.textContent = plant;
                item.style.cssText = `
                    padding: 12px 20px;
                    cursor: pointer;
                    transition: background 0.2s;
                `;
                item.addEventListener('mouseenter', () => {
                    item.style.background = 'var(--green-50)';
                });
                item.addEventListener('mouseleave', () => {
                    item.style.background = 'white';
                });
                item.addEventListener('click', () => {
                    plantSearch.value = plant;
                    autocompleteList.remove();
                    autocompleteList = null;
                });
                autocompleteList.appendChild(item);
            });

            plantSearch.parentElement.appendChild(autocompleteList);
        });

        // Close autocomplete on click outside
        document.addEventListener('click', function(e) {
            if (autocompleteList && !plantSearch.parentElement.contains(e.target)) {
                autocompleteList.remove();
                autocompleteList = null;
            }
        });
    }

    // Perform diagnosis
    function performDiagnosis() {
        const allSymptoms = [...selectedSymptoms.leaf, ...selectedSymptoms.growth];
        const plantName = plantSearch ? plantSearch.value : '';
        const lightLevel = selectedSymptoms.light;

        // Validate input
        if (allSymptoms.length === 0) {
            showNotification('Please select at least one symptom to diagnose.');
            return;
        }

        // Analyze symptoms
        const diagnosis = analyzeSymptomsAdvanced(allSymptoms, lightLevel, plantName);

        // Display results
        displayResults(diagnosis, plantName);
    }

    // Advanced symptom analysis
    function analyzeSymptomsAdvanced(symptoms, lightLevel, plantName) {
        let results = [];
        let lowLightScore = 0;
        let highLightScore = 0;
        let waterScore = 0;

        // Score symptoms
        symptoms.forEach(symptom => {
            if (diagnosisKnowledge.lowLight.symptoms.includes(symptom)) {
                lowLightScore++;
            }
            if (diagnosisKnowledge.tooMuchLight.symptoms.includes(symptom)) {
                highLightScore++;
            }
            if (diagnosisKnowledge.waterIssue.symptoms.includes(symptom)) {
                waterScore++;
            }
        });

        // Adjust based on light situation
        if (lightLevel === 'dark' || lightLevel === 'low') {
            lowLightScore += 2;
        } else if (lightLevel === 'bright') {
            highLightScore += 2;
        }

        // Determine primary diagnosis
        if (lowLightScore >= highLightScore && lowLightScore >= waterScore) {
            results.push({
                ...diagnosisKnowledge.lowLight,
                confidence: Math.min(95, 50 + lowLightScore * 10),
                primary: true
            });
        }

        if (highLightScore > 0 && (lightLevel === 'bright' || lightLevel === 'medium')) {
            results.push({
                ...diagnosisKnowledge.tooMuchLight,
                confidence: Math.min(85, 40 + highLightScore * 10),
                primary: lowLightScore < highLightScore
            });
        }

        if (waterScore > 1) {
            results.push({
                ...diagnosisKnowledge.waterIssue,
                confidence: Math.min(70, 30 + waterScore * 10),
                primary: false
            });
        }

        // Sort by confidence
        results.sort((a, b) => b.confidence - a.confidence);

        return results.length > 0 ? results : [{
            title: 'Analysis Complete',
            icon: '🔍',
            description: 'Based on your inputs, we recommend measuring your actual light levels to get precise recommendations.',
            recommendations: [
                'Use Shade Analyzer to measure exact PPFD levels',
                'Compare readings to your specific plant\'s requirements',
                'Monitor light throughout the day - it changes!',
                'Different spots in the same room can vary dramatically'
            ],
            ppfdNote: 'Accurate measurement is the only way to know for sure.',
            confidence: 100,
            primary: true
        }];
    }

    // Display diagnosis results
    function displayResults(diagnosis, plantName) {
        resultsContainer.innerHTML = '';
        resultsContainer.classList.add('show');

        // Scroll to results
        setTimeout(() => {
            resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);

        diagnosis.forEach((result, index) => {
            const card = document.createElement('div');
            card.className = 'result-card';
            card.style.animationDelay = `${index * 0.15}s`;

            const plantNote = plantName ? ` for your ${plantName}` : '';

            card.innerHTML = `
                <div class="result-header">
                    <div class="result-icon">${result.icon}</div>
                    <div>
                        <h3 class="result-title">${result.title}</h3>
                        <p class="result-subtitle">${result.confidence}% confidence${plantNote}</p>
                    </div>
                </div>
                <div class="result-content">
                    <p>${result.description}</p>
                    <p><strong>Recommendations:</strong></p>
                    <ul>
                        ${result.recommendations.map(rec => `<li>${rec}</li>`).join('')}
                    </ul>
                    <p style="margin-top: 16px; padding: 12px; background: var(--green-50); border-radius: 8px; font-size: 0.9375rem;">
                        <strong>💡 Light Insight:</strong> ${result.ppfdNote}
                    </p>
                </div>
                <a href="#buy" class="result-cta">
                    Get Accurate Readings with Shade Analyzer
                    <span>→</span>
                </a>
            `;

            resultsContainer.appendChild(card);
        });
    }

    // Show notification
    function showNotification(message) {
        const existing = document.querySelector('.diagnosis-notification');
        if (existing) existing.remove();

        const notification = document.createElement('div');
        notification.className = 'diagnosis-notification';
        notification.style.cssText = `
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background: var(--gray-800);
            color: white;
            padding: 16px 24px;
            border-radius: 12px;
            font-weight: 500;
            z-index: 1000;
            animation: slideUp 0.3s ease;
            box-shadow: 0 4px 12px rgba(0,0,0,0.2);
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideUp 0.3s ease reverse';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
