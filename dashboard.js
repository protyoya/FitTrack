// Dashboard data
const dashboardData = {
    steps: 7845,
    stepsGoal: 10000,
    calories: 1847,
    caloriesGoal: 2500,
    water: 2.1,
    waterGoal: 3,
    activeMinutes: 87,
    distance: 5.8,
    heartRate: 72,
    sleep: 7.5
};

// Initialize dashboard
function initDashboard() {
    // Update live clock
    updateClock();
    setInterval(updateClock, 1000);

    // Load dashboard data
    loadDashboardData();

    // Animate progress rings
    setTimeout(() => {
        animateProgressRing('steps', dashboardData.steps, dashboardData.stepsGoal);
        animateProgressRing('calories', dashboardData.calories, dashboardData.caloriesGoal);
        animateProgressRing('water', dashboardData.water, dashboardData.waterGoal);
    }, 500);
}

// Update live clock
function updateClock() {
    const now = new Date();
    const options = {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    };
    document.getElementById('liveClock').textContent = now.toLocaleDateString('en-US', options);
}

// Load dashboard data
function loadDashboardData() {
    // Steps
    document.getElementById('stepsValue').textContent = dashboardData.steps.toLocaleString();
    document.getElementById('stepsGoal').textContent = dashboardData.stepsGoal.toLocaleString();

    // Calories
    document.getElementById('caloriesValue').textContent = dashboardData.calories.toLocaleString();
    document.getElementById('caloriesGoal').textContent = dashboardData.caloriesGoal.toLocaleString();

    // Water
    document.getElementById('waterValue').textContent = dashboardData.water.toFixed(1);
    document.getElementById('waterGoal').textContent = dashboardData.waterGoal;

    // Additional stats
    document.getElementById('activeMinutes').textContent = dashboardData.activeMinutes;
    document.getElementById('distance').textContent = dashboardData.distance;
    document.getElementById('heartRate').textContent = dashboardData.heartRate;
    document.getElementById('sleep').textContent = dashboardData.sleep;
}

// Animate progress ring
function animateProgressRing(type, current, goal) {
    const percentage = Math.min((current / goal) * 100, 100);
    const circle = document.getElementById(`${type}Circle`);
    const percentText = document.getElementById(`${type}Percent`);
    
    // Circle circumference
    const radius = 90;
    const circumference = 2 * Math.PI * radius;
    
    // Calculate offset
    const offset = circumference - (percentage / 100) * circumference;
    
    // Animate
    circle.style.strokeDashoffset = offset;
    
    // Animate percentage text
    let currentPercentage = 0;
    const increment = percentage / 60; // 60 frames for smooth animation
    
    const animation = setInterval(() => {
        currentPercentage += increment;
        if (currentPercentage >= percentage) {
            currentPercentage = percentage;
            clearInterval(animation);
        }
        percentText.textContent = Math.round(currentPercentage) + '%';
    }, 16);
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initDashboard);
