const fortuneData = {
    money: {
        positive: [
            "오늘은 예상치 못한 수입이 들어올 가능성이 높아요! 💰",
            "투자나 부업에 대한 좋은 기회가 찾아올 수 있어요 ✨",
            "금전적으로 여유로운 하루가 될 것 같아요 💎",
            "쇼핑이나 구매 계획이 있다면 오늘이 딱이에요! 🛍️",
            "재정 관리에 대한 좋은 아이디어가 떠오를 거예요 📊",
            "오늘 만난 사람과의 대화에서 돈 버는 힌트를 얻을지도? 🤝"
        ],
        neutral: [
            "평소처럼 꾸준한 재정 관리가 중요한 하루예요 📝",
            "큰 변화는 없지만 안정적인 재물운을 보여요 🏛️",
            "지출과 수입의 균형을 맞춰가는 하루가 될 것 같아요 ⚖️"
        ],
        negative: [
            "오늘은 불필요한 지출을 조심하는 게 좋을 것 같아요 💸"
        ]
    },
    love: {
        positive: [
            "연인과의 달콤한 시간을 보낼 수 있는 날이에요 💕",
            "새로운 만남이나 썸의 진전이 있을 수 있어요! 😍",
            "좋아하는 사람으로부터 연락이 올지도 몰라요 📱",
            "오늘 만나는 사람 중에 특별한 인연이 있을 거예요 ✨",
            "연애에 대한 자신감이 UP되는 하루가 될 것 같아요 💪",
            "로맨틱한 분위기에서 고백을 받거나 할 수 있어요 🌹"
        ],
        neutral: [
            "평범하지만 안정적인 인간관계를 유지할 수 있어요 🤗",
            "연애운은 무난한 편이니 급하게 서두르지 마세요 🚶‍♀️",
            "친구들과의 우정이 더 깊어지는 하루가 될 거예요 👥"
        ],
        negative: [
            "오늘은 연인과의 작은 오해가 생길 수 있으니 조심하세요 😅"
        ]
    },
    business: {
        positive: [
            "업무에서 좋은 성과를 낼 수 있는 날이에요! 📈",
            "새로운 프로젝트나 기회가 찾아올 수 있어요 🚀",
            "상사나 동료들로부터 인정받을 가능성이 높아요 👏",
            "창의적인 아이디어가 샘솟는 하루가 될 것 같아요 💡",
            "네트워킹이나 인맥 관리에 좋은 날이에요 🤝",
            "승진이나 좋은 소식이 들려올지도 몰라요 📢"
        ],
        neutral: [
            "평소와 같은 페이스로 업무를 처리하면 돼요 📋",
            "무리하지 않고 꾸준히 해나가는 것이 중요해요 🏃‍♂️",
            "팀워크를 중시하며 협력하는 하루가 될 거예요 👫"
        ],
        negative: [
            "업무 처리 시 실수하지 않도록 꼼꼼히 체크하세요 ⚠️"
        ]
    },
    health: {
        positive: [
            "몸과 마음이 모두 건강한 하루를 보낼 수 있어요! 💪",
            "새로운 운동이나 다이어트에 도전하기 좋은 날이에요 🏃‍♀️",
            "스트레스가 해소되고 기분이 좋아질 거예요 😊",
            "피부나 외모가 평소보다 빛나 보일 수 있어요 ✨",
            "충분한 휴식과 수면으로 컨디션이 최고조예요 😴",
            "건강한 음식에 대한 욕구가 생길 수 있어요 🥗"
        ],
        neutral: [
            "평소 건강 관리 루틴을 꾸준히 유지하세요 🔄",
            "무리하지 않고 적당한 활동량을 유지하는 게 좋아요 🚶‍♂️",
            "규칙적인 생활 패턴이 중요한 하루예요 ⏰"
        ],
        negative: [
            "오늘은 피로가 쌓일 수 있으니 무리하지 마세요 😴"
        ]
    }
};

function generateLuckyNumbers() {
    const numbers = [];
    while (numbers.length < 6) {
        const num = Math.floor(Math.random() * 45) + 1;
        if (!numbers.includes(num)) {
            numbers.push(num);
        }
    }
    return numbers.sort((a, b) => a - b);
}
const luckyColors = [
    "핫핑크 💗", "네온그린 💚", "홀로그램 🌈", "라벤더 💜", 
    "코랄핑크 🌸", "민트 🍃", "골드 ✨", "실버 🤍"
];
const cautiousHours = [
    "오전 9-10시", "오후 2-3시", "오후 6-7시", "밤 10-11시"
];

const summaryMessages = {
    positive: [
        "오늘은 모든 면에서 긍정적인 에너지가 흘러요! ✨ 자신감을 가지고 새로운 도전을 시작해보세요. 당신의 밝은 기운이 주변 사람들에게도 좋은 영향을 줄 거예요. 😊",
        "전체적으로 행운이 함께하는 하루가 될 것 같아요! 🍀 작은 것에도 감사하는 마음을 가지면 더 큰 행복이 찾아올 거예요. 오늘 하루도 화이팅! 💪",
        "오늘은 당신의 매력이 최고조에 달하는 날이에요! ✨ 자신감 있게 원하는 것들을 추진해보세요. 좋은 결과가 기다리고 있을 거예요! 🌟"
    ],
    neutral: [
        "오늘은 평온한 하루가 될 것 같아요. 🌸 무리하지 말고 자신의 페이스를 유지하는 것이 중요해요. 작은 행복들을 찾아보며 하루를 즐겨보세요! 😌",
        "특별할 것 없는 평범한 하루일 수 있지만, 그 속에서도 소소한 기쁨을 찾을 수 있을 거예요. 🌈 주변 사람들과의 소통을 늘려보는 건 어떨까요? 💬",
        "안정적인 하루가 예상돼요. 📚 급하게 서두르기보다는 차근차근 계획을 세우며 보내세요. 꾸준함이 가장 큰 힘이 될 거예요! 🎯"
    ],
    negative: [
        "오늘은 조금 힘든 하루가 될 수도 있어요. 😔 하지만 걱정하지 마세요! 이런 날일수록 자신을 더 아껴주세요. 🫂 충분한 휴식을 취하고, 좋아하는 음식을 먹거나 취미 활동을 하면서 스트레스를 해소해보세요. 내일은 분명 더 나은 날이 올 거예요! 💙 어려운 순간은 성장의 기회라는 것을 잊지 마세요. 🌱"
    ]
};

function getRandomByProbability(positive, neutral, negative) {
    const rand = Math.random() * 100;
    
    if (rand < 60) {
        return positive[Math.floor(Math.random() * positive.length)];
    } else if (rand < 90) {
        return neutral[Math.floor(Math.random() * neutral.length)];
    } else {
        return negative[Math.floor(Math.random() * negative.length)];
    }
}

function getRandomByProbabilityWithSeed(positive, neutral, negative, randomFn) {
    const rand = randomFn() * 100;
    
    if (rand < 60) {
        return positive[Math.floor(randomFn() * positive.length)];
    } else if (rand < 90) {
        return neutral[Math.floor(randomFn() * neutral.length)];
    } else {
        return negative[Math.floor(randomFn() * negative.length)];
    }
}

function calculateAge(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
    }
    
    return age;
}

function generatePersonalizedSeed(birthDate) {
    const today = new Date();
    const birth = new Date(birthDate);
    const age = calculateAge(birthDate);
    
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    const birthDayOfYear = Math.floor((birth - new Date(birth.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
    
    return (age * 100) + (dayOfYear % 50) + (birthDayOfYear % 30);
}

function seededRandom(seed) {
    const x = Math.sin(seed) * 10000;
    return x - Math.floor(x);
}

function generateFortune() {
    const birthDate = document.getElementById('birthdate').value;
    
    if (!birthDate) {
        alert('생년월일을 선택해주세요! 📅');
        return;
    }
    
    const btn = document.getElementById('fortuneBtn');
    btn.textContent = '운세 생성 중...';
    btn.disabled = true;
    btn.classList.add('pulse');
    
    setTimeout(() => {
        const seed = generatePersonalizedSeed(birthDate);
        
        const seededRand = () => seededRandom(seed + Math.floor(Date.now() / 1000000));
        
        const moneyFortune = getRandomByProbabilityWithSeed(
            fortuneData.money.positive,
            fortuneData.money.neutral,
            fortuneData.money.negative,
            seededRand
        );
        
        const loveFortune = getRandomByProbabilityWithSeed(
            fortuneData.love.positive,
            fortuneData.love.neutral,
            fortuneData.love.negative,
            seededRand
        );
        
        const businessFortune = getRandomByProbabilityWithSeed(
            fortuneData.business.positive,
            fortuneData.business.neutral,
            fortuneData.business.negative,
            seededRand
        );
        
        const healthFortune = getRandomByProbabilityWithSeed(
            fortuneData.health.positive,
            fortuneData.health.neutral,
            fortuneData.health.negative,
            seededRand
        );
        
        const luckyNumbers = generateLuckyNumbers();
        const luckyColor = luckyColors[Math.floor(Math.random() * luckyColors.length)];
        const cautiousTime = cautiousHours[Math.floor(Math.random() * cautiousHours.length)];
        
        const positiveCount = [moneyFortune, loveFortune, businessFortune, healthFortune]
            .filter(fortune => 
                fortuneData.money.positive.includes(fortune) ||
                fortuneData.love.positive.includes(fortune) ||
                fortuneData.business.positive.includes(fortune) ||
                fortuneData.health.positive.includes(fortune)
            ).length;
            
        const negativeCount = [moneyFortune, loveFortune, businessFortune, healthFortune]
            .filter(fortune => 
                fortuneData.money.negative.includes(fortune) ||
                fortuneData.love.negative.includes(fortune) ||
                fortuneData.business.negative.includes(fortune) ||
                fortuneData.health.negative.includes(fortune)
            ).length;
        
        let overallSummary;
        if (negativeCount >= 2) {
            overallSummary = summaryMessages.negative[Math.floor(Math.random() * summaryMessages.negative.length)];
        } else if (positiveCount >= 3) {
            overallSummary = summaryMessages.positive[Math.floor(Math.random() * summaryMessages.positive.length)];
        } else {
            overallSummary = summaryMessages.neutral[Math.floor(Math.random() * summaryMessages.neutral.length)];
        }
        
        document.getElementById('moneyFortune').textContent = moneyFortune;
        document.getElementById('loveFortune').textContent = loveFortune;
        document.getElementById('businessFortune').textContent = businessFortune;
        document.getElementById('healthFortune').textContent = healthFortune;
        document.getElementById('luckyNumber').textContent = luckyNumbers.join(', ');
        document.getElementById('luckyColor').textContent = luckyColor;
        document.getElementById('cautiousTime').textContent = cautiousTime;
        document.getElementById('overallSummary').textContent = overallSummary;
        
        document.getElementById('resultSection').style.display = 'block';
        document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
        
        btn.textContent = '다시 보기';
        btn.disabled = false;
        btn.classList.remove('pulse');
    }, 1500);
}

document.getElementById('birthdate').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        generateFortune();
    }
});

window.addEventListener('load', function() {
    const today = new Date().toISOString().split('T')[0];
    document.querySelector('.date').textContent = new Date().toLocaleDateString('ko-KR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        weekday: 'long'
    });
});