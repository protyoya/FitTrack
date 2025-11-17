// Weekly data for charts
const weeklyData = {
    activities: [3, 5, 4, 6, 5, 7, 4],  // Activities per day
    calories: [850, 1200, 950, 1500, 1100, 1650, 900]  // Calories per day
};

// Initialize
function initInsights() {
    loadWeeklyData();
    renderCharts();
    renderStats();
    renderActivityBreakdown();
    setupEventListeners();
}

// Load weekly data (combine localStorage activities)
function loadWeeklyData() {
    const stored = localStorage.getItem('fittrack_activities');
    if (stored) {
        const activities = JSON.parse(stored);
        // You can process activities to update weekly data if needed
        // For now, we'll use the static data
    }
}

// Render charts
function renderCharts() {
    renderActivitiesChart();
    renderCaloriesChart();
}

// Render activities chart
function renderActivitiesChart() {
    const maxValue = Math.max(...weeklyData.activities);
    const chartBars = document.querySelectorAll('#weeklyActivitiesChart .chart-bar');

    chartBars.forEach((bar, index) => {
        const value = weeklyData.activities[index];
        const heightPercent = (value / maxValue) * 100;
        
        setTimeout(() => {
            bar.style.height = heightPercent + '%';
            bar.querySelector('.bar-value').textContent = value;
        }, index * 100);
    });
}

// Render calories chart
function renderCaloriesChart() {
    const maxValue = Math.max(...weeklyData.calories);
    const chartBars = document.querySelectorAll('#weeklyCaloriesChart .chart-bar');

    chartBars.forEach((bar, index) => {
        const value = weeklyData.calories[index];
        const heightPercent = (value / maxValue) * 100;
        
        setTimeout(() => {
            bar.style.height = heightPercent + '%';
            bar.querySelector('.bar-value').textContent = value;
        }, index * 100);
    });
}

// Render stats
function renderStats() {
    // Total activities
    const totalActivities = weeklyData.activities.reduce((sum, val) => sum + val, 0);
    document.getElementById('totalActivities').textContent = totalActivities;

    // Weekly calories
    const weeklyCalories = weeklyData.calories.reduce((sum, val) => sum + val, 0);
    document.getElementById('weeklyCalories').textContent = weeklyCalories.toLocaleString();

    // Weekly minutes (estimate: avg 30 min per activity)
    const weeklyMinutes = totalActivities * 30;
    document.getElementById('weeklyMinutes').textContent = weeklyMinutes;

    // Goals met (days with 3+ activities)
    const goalsMet = weeklyData.activities.filter(count => count >= 3).length;
    document.getElementById('goalsMet').textContent = goalsMet;
}

// Render activity breakdown
function renderActivityBreakdown() {
    const stored = localStorage.getItem('fittrack_activities');
    const activityTypes = {};

    if (stored) {
        const activities = JSON.parse(stored);
        
        // Count activity types
        activities.forEach(activity => {
            const name = activity.name;
            activityTypes[name] = (activityTypes[name] || 0) + 1;
        });
    } else {
        // Use sample data
        activityTypes['Running'] = 5;
        activityTypes['Cycling'] = 4;
        activityTypes['Yoga'] = 6;
        activityTypes['Swimming'] = 3;
        activityTypes['Weight Training'] = 4;
        activityTypes['Walking'] = 7;
    }

    const container = document.getElementById('activityBreakdown');
    
    if (Object.keys(activityTypes).length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No activities to display</p>
            </div>
        `;
        return;
    }

    // Sort by count descending
    const sorted = Object.entries(activityTypes).sort((a, b) => b[1] - a[1]);

    container.innerHTML = sorted.map(([name, count]) => `
        <div class="breakdown-item">
            <span class="breakdown-name">${name}</span>
            <span class="breakdown-count">${count}</span>
        </div>
    `).join('');
}

// Setup event listeners
function setupEventListeners() {
    // Download button
    document.getElementById('downloadBtn').addEventListener('click', handleDownload);

    // Reset button
    document.getElementById('resetBtn').addEventListener('click', () => {
        document.getElementById('resetModal').classList.add('active');
    });

    // Cancel reset
    document.getElementById('cancelResetBtn').addEventListener('click', () => {
        document.getElementById('resetModal').classList.remove('active');
    });

    // Confirm reset
    document.getElementById('confirmResetBtn').addEventListener('click', handleReset);

    // Close download modal
    document.getElementById('closeDownloadBtn').addEventListener('click', () => {
        document.getElementById('downloadModal').classList.remove('active');
    });

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
}

// Handle download
function handleDownload() {
    // Simulate download
    const summary = generateSummary();
    
    // Create a blob and download
    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `FitTrack_Summary_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Show success modal
    document.getElementById('downloadModal').classList.add('active');
}

// Generate summary
function generateSummary() {
    const totalActivities = weeklyData.activities.reduce((sum, val) => sum + val, 0);
    const weeklyCalories = weeklyData.calories.reduce((sum, val) => sum + val, 0);
    const goalsMet = weeklyData.activities.filter(count => count >= 3).length;

    return `
FitTrack Pro - Weekly Summary
Generated: ${new Date().toLocaleString()}

==========================================
WEEKLY OVERVIEW
==========================================
Total Activities: ${totalActivities}
Total Calories Burned: ${weeklyCalories.toLocaleString()} kcal
Active Days: 7
Goals Met: ${goalsMet}/7

==========================================
DAILY BREAKDOWN
==========================================
Monday:    ${weeklyData.activities[0]} activities, ${weeklyData.calories[0]} cal
Tuesday:   ${weeklyData.activities[1]} activities, ${weeklyData.calories[1]} cal
Wednesday: ${weeklyData.activities[2]} activities, ${weeklyData.calories[2]} cal
Thursday:  ${weeklyData.activities[3]} activities, ${weeklyData.calories[3]} cal
Friday:    ${weeklyData.activities[4]} activities, ${weeklyData.calories[4]} cal
Saturday:  ${weeklyData.activities[5]} activities, ${weeklyData.calories[5]} cal
Sunday:    ${weeklyData.activities[6]} activities, ${weeklyData.calories[6]} cal

==========================================
RECOMMENDATIONS
==========================================
✓ Great job staying active this week!
✓ Try to maintain consistency in your workout schedule
✓ Consider adding variety to your activities
✓ Stay hydrated and get adequate rest

Keep up the excellent work! 💪
    `.trim();
}

// Handle reset
function handleReset() {
    if (confirm('This will clear all your data including activities, meals, and progress. Are you absolutely sure?')) {
        // Clear localStorage
        localStorage.removeItem('fittrack_activities');
        localStorage.removeItem('fittrack_meals');
        
        // Clear sessionStorage
        sessionStorage.clear();

        // Close modal
        document.getElementById('resetModal').classList.remove('active');

        // Show success message
        alert('Dashboard has been reset successfully!');

        // Reload page
        setTimeout(() => {
            window.location.reload();
        }, 1000);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initInsights);
