// Academic Compass - JavaScript Application
class AcademicCompass {
    constructor() {
        this.currentPage = 'home';
        this.currentQuestion = 0;
        this.testAnswers = [];
        this.testResults = null;
        
        // RIASEC Questions Data
        this.riasecQuestions = [
            {
                "id": 1,
                "category": "Realistic",
                "question": "أستمتع بالعمل بيدي وإصلاح الأشياء المكسورة",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 2,
                "category": "Investigative",
                "question": "أحب حل المسائل الرياضية والعلمية المعقدة",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 3,
                "category": "Artistic",
                "question": "أستمتع بالأنشطة الإبداعية مثل الرسم أو الكتابة",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 4,
                "category": "Social",
                "question": "أفضل العمل مع الناس ومساعدة الآخرين",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 5,
                "category": "Enterprising",
                "question": "أستمتع بقيادة المشاريع وإقناع الآخرين بأفكاري",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 6,
                "category": "Conventional",
                "question": "أفضل العمل المنظم والمهام الروتينية الواضحة",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 7,
                "category": "Realistic",
                "question": "أستمتع بالأنشطة الخارجية والرياضة",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 8,
                "category": "Investigative",
                "question": "أفضل البحث والاستقصاء لفهم كيفية عمل الأشياء",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 9,
                "category": "Artistic",
                "question": "أحب التعبير عن نفسي من خلال الفن والموسيقى",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 10,
                "category": "Social",
                "question": "أستمتع بتعليم الآخرين ونقل المعرفة لهم",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 11,
                "category": "Enterprising",
                "question": "أحب المخاطرة المحسوبة في الأعمال والاستثمار",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 12,
                "category": "Conventional",
                "question": "أفضل اتباع التعليمات والإجراءات المحددة",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 13,
                "category": "Realistic",
                "question": "أستمتع بالعمل مع الآلات والأدوات التقنية",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 14,
                "category": "Investigative",
                "question": "أحب التفكير النقدي وتحليل البيانات",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 15,
                "category": "Artistic",
                "question": "أفضل البيئات الإبداعية والمرنة في العمل",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 16,
                "category": "Social",
                "question": "أستمتع بالعمل التطوعي وخدمة المجتمع",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 17,
                "category": "Enterprising",
                "question": "أحب المنافسة وتحقيق أهداف مبيعات عالية",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 18,
                "category": "Conventional",
                "question": "أفضل الأعمال المكتبية والمحاسبة المالية",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 19,
                "category": "Realistic",
                "question": "أستمتع ببناء وتركيب الأشياء من الصفر",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            },
            {
                "id": 20,
                "category": "Investigative",
                "question": "أفضل العمل في المختبرات والبحث العلمي",
                "options": ["لا أوافق بشدة", "لا أوافق", "أوافق", "أوافق بشدة"]
            }
        ];

        // University Majors Data
        this.majorsData = {
            "engineering": {
                "name": "كلية الهندسة",
                "departments": [
                    {
                        "name": "الهندسة الكهربائية والحاسوبية",
                        "riasec": ["Investigative", "Realistic"],
                        "salary": "15,000 - 30,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "تصميم وتطوير الأنظمة الكهربائية والإلكترونية"
                    },
                    {
                        "name": "الهندسة الميكانيكية",
                        "riasec": ["Realistic", "Investigative"],
                        "salary": "12,000 - 25,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "تصميم وتصنيع الآلات والأنظمة الميكانيكية"
                    },
                    {
                        "name": "الهندسة المدنية",
                        "riasec": ["Realistic", "Conventional"],
                        "salary": "10,000 - 22,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "تصميم وبناء البنية التحتية والمباني"
                    },
                    {
                        "name": "الهندسة الكيميائية",
                        "riasec": ["Investigative", "Realistic"],
                        "salary": "14,000 - 28,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "تطوير العمليات الصناعية والكيميائية"
                    },
                    {
                        "name": "الهندسة الصناعية",
                        "riasec": ["Enterprising", "Conventional"],
                        "salary": "13,000 - 26,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "تحسين العمليات والإنتاجية في المصانع"
                    },
                    {
                        "name": "هندسة الطيران",
                        "riasec": ["Investigative", "Realistic"],
                        "salary": "18,000 - 35,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "تصميم وتطوير الطائرات والأنظمة الفضائية"
                    }
                ]
            },
            "computing": {
                "name": "كلية الحاسبات وتقنية المعلومات",
                "departments": [
                    {
                        "name": "علوم الحاسب",
                        "riasec": ["Investigative", "Conventional"],
                        "salary": "12,000 - 28,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "برمجة وتطوير التطبيقات والأنظمة"
                    },
                    {
                        "name": "نظم المعلومات",
                        "riasec": ["Conventional", "Enterprising"],
                        "salary": "11,000 - 24,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "إدارة وتحليل أنظمة المعلومات في المؤسسات"
                    },
                    {
                        "name": "تقنية المعلومات",
                        "riasec": ["Realistic", "Conventional"],
                        "salary": "10,000 - 22,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "إدارة وصيانة الشبكات والأنظمة التقنية"
                    },
                    {
                        "name": "الأمن السيبراني",
                        "riasec": ["Investigative", "Conventional"],
                        "salary": "15,000 - 35,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "حماية الأنظمة والبيانات من التهديدات الإلكترونية"
                    }
                ]
            },
            "business": {
                "name": "كلية الاقتصاد والإدارة",
                "departments": [
                    {
                        "name": "إدارة الأعمال",
                        "riasec": ["Enterprising", "Social"],
                        "salary": "8,000 - 25,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "إدارة الشركات والمؤسسات التجارية"
                    },
                    {
                        "name": "المحاسبة",
                        "riasec": ["Conventional", "Investigative"],
                        "salary": "7,000 - 20,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "إعداد التقارير المالية والمحاسبية"
                    },
                    {
                        "name": "التمويل والاستثمار",
                        "riasec": ["Enterprising", "Investigative"],
                        "salary": "10,000 - 30,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "إدارة الاستثمارات والأسواق المالية"
                    },
                    {
                        "name": "التسويق",
                        "riasec": ["Enterprising", "Artistic"],
                        "salary": "8,000 - 22,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "ترويج المنتجات وإدارة العلاقات مع العملاء"
                    },
                    {
                        "name": "الاقتصاد",
                        "riasec": ["Investigative", "Enterprising"],
                        "salary": "9,000 - 25,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "تحليل الأسواق والسياسات الاقتصادية"
                    }
                ]
            },
            "medicine": {
                "name": "كلية الطب",
                "departments": [
                    {
                        "name": "الطب البشري",
                        "riasec": ["Social", "Investigative"],
                        "salary": "20,000 - 50,000 ريال شهرياً",
                        "demand": "عالية جداً",
                        "description": "تشخيص ومعالجة الأمراض والإصابات"
                    },
                    {
                        "name": "طب الأسنان",
                        "riasec": ["Realistic", "Social"],
                        "salary": "15,000 - 35,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "علاج أمراض الفم والأسنان"
                    },
                    {
                        "name": "الصيدلة",
                        "riasec": ["Investigative", "Social"],
                        "salary": "10,000 - 25,000 ريال شهرياً",
                        "demand": "عالية",
                        "description": "تحضير وصرف الأدوية والعقاقير"
                    }
                ]
            },
            "sciences": {
                "name": "كلية العلوم",
                "departments": [
                    {
                        "name": "الرياضيات",
                        "riasec": ["Investigative", "Conventional"],
                        "salary": "8,000 - 18,000 ريال شهرياً",
                        "demand": "متوسطة",
                        "description": "البحث الرياضي والتدريس الأكاديمي"
                    },
                    {
                        "name": "الفيزياء",
                        "riasec": ["Investigative", "Realistic"],
                        "salary": "9,000 - 20,000 ريال شهرياً",
                        "demand": "متوسطة",
                        "description": "البحث العلمي في الفيزياء النظرية والتطبيقية"
                    },
                    {
                        "name": "الكيمياء",
                        "riasec": ["Investigative", "Realistic"],
                        "salary": "8,500 - 19,000 ريال شهرياً",
                        "demand": "متوسطة",
                        "description": "البحث الكيميائي والتطوير الصناعي"
                    },
                    {
                        "name": "الأحياء",
                        "riasec": ["Investigative", "Social"],
                        "salary": "8,000 - 18,000 ريال شهرياً",
                        "demand": "متوسطة",
                        "description": "البحث البيولوجي وعلوم الحياة"
                    }
                ]
            }
        };

        // Chat responses
        this.chatResponses = {
            "greeting": "مرحباً! أنا مساعدك الذكي في بوصلتي الأكاديمية. كيف يمكنني مساعدتك اليوم؟",
            "about": "بوصلتي الأكاديمية هو نظام ذكي لإرشاد الطلاب في اختيار التخصص الجامعي المناسب بناءً على اختبار علمي معتمد.",
            "test": "اختبار الميول المهني يحتوي على 20 سؤالاً علمياً قائماً على نموذج RIASEC المعتمد دولياً لتحديد شخصيتك المهنية.",
            "results": "ستحصل على تحليل مفصل لشخصيتك المهنية مع توصيات مخصصة للتخصصات المناسبة ومعلومات سوق العمل.",
            "majors": "نوفر معلومات شاملة عن جميع التخصصات المتاحة في جامعة الملك عبدالعزيز مع الرواتب المتوقعة ومستوى الطلب.",
            "default": "أعتذر، لم أفهم سؤالك. يمكنك أن تسأل عن: الاختبار، التخصصات، النتائج، أو أي معلومة تحتاجها."
        };

        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadMajors();
        this.initializeTest();
    }

    setupEventListeners() {
        // Chat input
        const chatInput = document.getElementById('chatInput');
        if (chatInput) {
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.sendMessage();
                }
            });
        }

        // Major filters
        const majorSearch = document.getElementById('majorSearch');
        const collegeFilter = document.getElementById('collegeFilter');
        const demandFilter = document.getElementById('demandFilter');

        if (majorSearch) majorSearch.addEventListener('input', () => this.filterMajors());
        if (collegeFilter) collegeFilter.addEventListener('change', () => this.filterMajors());
        if (demandFilter) demandFilter.addEventListener('change', () => this.filterMajors());
    }

    // Page Navigation
    showPage(pageId) {
        // Update navigation
        document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelector(`[onclick="showPage('${pageId}')"]`).classList.add('active');

        // Update pages
        document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
        document.getElementById(pageId).classList.add('active');

        this.currentPage = pageId;

        // Special handling for test page
        if (pageId === 'test') {
            this.resetTest();
        }
    }

    // Test Functions
    initializeTest() {
        this.currentQuestion = 0;
        this.testAnswers = new Array(20).fill(null);
        document.getElementById('totalQuestions').textContent = this.riasecQuestions.length;
    }

    resetTest() {
        this.currentQuestion = 0;
        this.testAnswers = new Array(20).fill(null);
        this.loadQuestion();
        this.updateProgressBar();
        this.updateNavigationButtons();
    }

    loadQuestion() {
        const question = this.riasecQuestions[this.currentQuestion];
        const container = document.getElementById('questionContainer');
        
        container.innerHTML = `
            <div class="question">
                <h3>${question.question}</h3>
                <div class="options">
                    ${question.options.map((option, index) => `
                        <div class="option" onclick="selectOption(${index})">
                            <input type="radio" name="q${question.id}" value="${index}" 
                                   ${this.testAnswers[this.currentQuestion] === index ? 'checked' : ''}>
                            <span>${option}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;

        document.getElementById('currentQuestion').textContent = this.currentQuestion + 1;
        this.updateProgressBar();
        this.updateNavigationButtons();
    }

    selectOption(optionIndex) {
        this.testAnswers[this.currentQuestion] = optionIndex;
        
        // Update UI
        document.querySelectorAll('.option').forEach((option, index) => {
            option.classList.toggle('selected', index === optionIndex);
        });

        this.updateNavigationButtons();
    }

    nextQuestion() {
        if (this.currentQuestion < this.riasecQuestions.length - 1) {
            this.currentQuestion++;
            this.loadQuestion();
        }
    }

    previousQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            this.loadQuestion();
        }
    }

    updateProgressBar() {
        const progress = ((this.currentQuestion + 1) / this.riasecQuestions.length) * 100;
        document.getElementById('progressBar').style.width = `${progress}%`;
    }

    updateNavigationButtons() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const finishBtn = document.getElementById('finishBtn');

        prevBtn.disabled = this.currentQuestion === 0;

        if (this.currentQuestion === this.riasecQuestions.length - 1) {
            nextBtn.classList.add('hidden');
            finishBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            finishBtn.classList.add('hidden');
        }

        // Enable/disable next button based on answer
        const hasAnswer = this.testAnswers[this.currentQuestion] !== null;
        nextBtn.disabled = !hasAnswer;
        finishBtn.disabled = this.testAnswers.some(answer => answer === null);
    }

    finishTest() {
        if (this.testAnswers.some(answer => answer === null)) {
            alert('يرجى الإجابة على جميع الأسئلة أولاً');
            return;
        }

        this.calculateResults();
        this.showPage('results');
        this.displayResults();
    }

    calculateResults() {
        const scores = {
            Realistic: 0,
            Investigative: 0,
            Artistic: 0,
            Social: 0,
            Enterprising: 0,
            Conventional: 0
        };

        this.riasecQuestions.forEach((question, index) => {
            const answer = this.testAnswers[index];
            if (answer !== null) {
                scores[question.category] += (answer + 1); // Convert 0-3 to 1-4
            }
        });

        // Calculate percentages
        const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
        const percentages = {};
        
        Object.keys(scores).forEach(category => {
            percentages[category] = Math.round((scores[category] / total) * 100);
        });

        this.testResults = { scores, percentages };
    }

    displayResults() {
        if (!this.testResults) return;

        this.createChart();
        this.displayPersonalityType();
        this.displayRecommendations();
    }

    createChart() {
        const ctx = document.getElementById('riasecChart').getContext('2d');
        const data = this.testResults.percentages;

        new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['واقعي (R)', 'استقصائي (I)', 'فني (A)', 'اجتماعي (S)', 'مبادر (E)', 'تقليدي (C)'],
                datasets: [{
                    label: 'النسبة المئوية',
                    data: [
                        data.Realistic,
                        data.Investigative,
                        data.Artistic,
                        data.Social,
                        data.Enterprising,
                        data.Conventional
                    ],
                    backgroundColor: 'rgba(31, 184, 205, 0.2)',
                    borderColor: '#1FB8CD',
                    borderWidth: 2,
                    pointBackgroundColor: '#1FB8CD',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#1FB8CD'
                }]
            },
            options: {
                responsive: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        ticks: {
                            font: {
                                family: 'Tajawal, Arial, sans-serif'
                            }
                        },
                        pointLabels: {
                            font: {
                                family: 'Tajawal, Arial, sans-serif'
                            }
                        }
                    }
                }
            }
        });
    }

    displayPersonalityType() {
        const scores = this.testResults.percentages;
        const dominant = Object.keys(scores).reduce((a, b) => scores[a] > scores[b] ? a : b);
        
        const typeDescriptions = {
            Realistic: {
                title: 'الشخصية الواقعية (R)',
                description: 'تفضل الأعمال العملية والتطبيقية، وتستمتع بالعمل بالأدوات والآلات. مناسبة للهندسة والتكنولوجيا.'
            },
            Investigative: {
                title: 'الشخصية الاستقصائية (I)',
                description: 'تحب البحث والتحليل وحل المشكلات المعقدة. مناسبة للعلوم والطب والبحث الأكاديمي.'
            },
            Artistic: {
                title: 'الشخصية الفنية (A)',
                description: 'تستمتع بالإبداع والتعبير الفني والأنشطة الإبداعية. مناسبة للفنون والتصميم والإعلام.'
            },
            Social: {
                title: 'الشخصية الاجتماعية (S)',
                description: 'تفضل مساعدة الآخرين والعمل مع الناس. مناسبة للطب والتعليم والخدمة الاجتماعية.'
            },
            Enterprising: {
                title: 'الشخصية المبادرة (E)',
                description: 'تحب القيادة والمبادرة وإدارة الأعمال. مناسبة لإدارة الأعمال والمبيعات وريادة الأعمال.'
            },
            Conventional: {
                title: 'الشخصية التقليدية (C)',
                description: 'تفضل الأعمال المنظمة والروتينية والدقة في التفاصيل. مناسبة للمحاسبة والإدارة ونظم المعلومات.'
            }
        };

        const personalityCard = document.getElementById('personalityCard');
        const dominantType = typeDescriptions[dominant];
        
        personalityCard.innerHTML = `
            <div class="personality-title">${dominantType.title}</div>
            <div class="personality-description">${dominantType.description}</div>
            <div style="margin-top: 16px; font-weight: 500;">
                النسبة: ${scores[dominant]}%
            </div>
        `;
    }

    displayRecommendations() {
        const scores = this.testResults.percentages;
        const recommendations = [];

        // Get all departments from all colleges
        Object.values(this.majorsData).forEach(college => {
            college.departments.forEach(dept => {
                let matchScore = 0;
                dept.riasec.forEach(trait => {
                    matchScore += scores[trait] || 0;
                });
                
                if (matchScore > 0) {
                    recommendations.push({
                        ...dept,
                        college: college.name,
                        matchScore: Math.round(matchScore / dept.riasec.length)
                    });
                }
            });
        });

        // Sort by match score and take top 6
        recommendations.sort((a, b) => b.matchScore - a.matchScore);
        const topRecommendations = recommendations.slice(0, 6);

        const grid = document.getElementById('recommendationsGrid');
        grid.innerHTML = topRecommendations.map(rec => `
            <div class="recommendation-card">
                <h4>${rec.name}</h4>
                <p><strong>${rec.college}</strong></p>
                <p>${rec.description}</p>
                <div class="salary-info">💰 ${rec.salary}</div>
                <div style="margin-top: 8px;">
                    <span class="demand-info ${this.getDemandClass(rec.demand)}">
                        📊 ${rec.demand}
                    </span>
                    <span style="float: left; background: var(--color-bg-1); padding: 4px 8px; border-radius: 4px; font-size: 12px;">
                        توافق: ${rec.matchScore}%
                    </span>
                </div>
            </div>
        `).join('');
    }

    getDemandClass(demand) {
        switch (demand) {
            case 'عالية جداً': return 'demand-very-high';
            case 'عالية': return 'demand-high';
            case 'متوسطة': return 'demand-medium';
            default: return 'demand-medium';
        }
    }

    // Majors Functions
    loadMajors() {
        this.filterMajors();
    }

    filterMajors() {
        const searchTerm = document.getElementById('majorSearch')?.value.toLowerCase() || '';
        const collegeFilter = document.getElementById('collegeFilter')?.value || '';
        const demandFilter = document.getElementById('demandFilter')?.value || '';

        const majorsGrid = document.getElementById('majorsGrid');
        if (!majorsGrid) return;

        let filteredMajors = [];

        Object.keys(this.majorsData).forEach(collegeKey => {
            const college = this.majorsData[collegeKey];
            
            if (collegeFilter && collegeFilter !== collegeKey) return;

            college.departments.forEach(dept => {
                const matchesSearch = dept.name.toLowerCase().includes(searchTerm) ||
                                    dept.description.toLowerCase().includes(searchTerm);
                const matchesDemand = !demandFilter || dept.demand === demandFilter;

                if (matchesSearch && matchesDemand) {
                    filteredMajors.push({
                        ...dept,
                        college: college.name
                    });
                }
            });
        });

        majorsGrid.innerHTML = filteredMajors.map(major => `
            <div class="major-card">
                <h4>${major.name}</h4>
                <p><strong>${major.college}</strong></p>
                <p>${major.description}</p>
                <div class="major-details">
                    <div class="salary-info">💰 ${major.salary}</div>
                    <span class="demand-info ${this.getDemandClass(major.demand)}">
                        📊 ${major.demand}
                    </span>
                </div>
            </div>
        `).join('');
    }

    // Chat Functions
    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message) return;

        this.addMessage(message, 'user');
        input.value = '';

        // Generate bot response
        setTimeout(() => {
            const response = this.generateResponse(message);
            this.addMessage(response, 'bot');
        }, 1000);
    }

    addMessage(message, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.textContent = message;
        
        messageDiv.appendChild(contentDiv);
        messagesContainer.appendChild(messageDiv);
        
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    generateResponse(message) {
        const lowerMessage = message.toLowerCase();
        
        if (lowerMessage.includes('اختبار') || lowerMessage.includes('test')) {
            return this.chatResponses.test;
        } else if (lowerMessage.includes('تخصص') || lowerMessage.includes('major')) {
            return this.chatResponses.majors;
        } else if (lowerMessage.includes('نتائج') || lowerMessage.includes('result')) {
            return this.chatResponses.results;
        } else if (lowerMessage.includes('نظام') || lowerMessage.includes('about') || lowerMessage.includes('ما هو')) {
            return this.chatResponses.about;
        } else if (lowerMessage.includes('مرحبا') || lowerMessage.includes('السلام') || lowerMessage.includes('hello')) {
            return this.chatResponses.greeting;
        } else {
            return this.chatResponses.default;
        }
    }

    askQuestion(type) {
        const responses = {
            'about': this.chatResponses.about,
            'test': this.chatResponses.test,
            'majors': this.chatResponses.majors,
            'results': this.chatResponses.results
        };
        
        this.addMessage(responses[type], 'bot');
    }
}

// Global functions for HTML onclick events
function showPage(pageId) {
    window.compass.showPage(pageId);
}

function selectOption(optionIndex) {
    window.compass.selectOption(optionIndex);
}

function nextQuestion() {
    window.compass.nextQuestion();
}

function previousQuestion() {
    window.compass.previousQuestion();
}

function finishTest() {
    window.compass.finishTest();
}

function sendMessage() {
    window.compass.sendMessage();
}

function askQuestion(type) {
    window.compass.askQuestion(type);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    window.compass = new AcademicCompass();
});