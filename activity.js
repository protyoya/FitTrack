// Activity data
let activities = [
    {
        id: 1,
        name: 'Morning Run',
        duration: 45,
        calories: 450,
        time: 'morning',
        timestamp: new Date('2024-11-17T07:00:00')
    },
    {
        id: 2,
        name: 'Yoga Session',
        duration: 30,
        calories: 150,
        time: 'morning',
        timestamp: new Date('2024-11-17T08:30:00')
    },
    {
        id: 3,
        name: 'Cycling',
        duration: 60,
        calories: 550,
        time: 'afternoon',
        timestamp: new Date('2024-11-17T14:00:00')
    },
    {
        id: 4,
        name: 'Weight Training',
        duration: 40,
        calories: 320,
        time: 'afternoon',
        timestamp: new Date('2024-11-17T16:30:00')
    },
    {
        id: 5,
        name: 'Evening Walk',
        duration: 25,
        calories: 180,
        time: 'evening',
        timestamp: new Date('2024-11-17T19:00:00')
    },
    {
        id: 6,
        name: 'Swimming',
        duration: 35,
        calories: 380,
        time: 'evening',
        timestamp: new Date('2024-11-17T20:00:00')
    }
];

let currentFilter = 'all';

// Initialize
function initActivityLog() {
    loadActivitiesFromStorage();
    renderActivities();
    setupEventListeners();
}

// Load activities from localStorage
function loadActivitiesFromStorage() {
    const stored = localStorage.getItem('fittrack_activities');
    if (stored) {
        activities = JSON.parse(stored).map(activity => ({
            ...activity,
            timestamp: new Date(activity.timestamp)
        }));
    }
}

// Save activities to localStorage
function saveActivitiesToStorage() {
    localStorage.setItem('fittrack_activities', JSON.stringify(activities));
}

// Setup event listeners
function setupEventListeners() {
    // Add activity button
    document.getElementById('addActivityBtn').addEventListener('click', openModal);

    // Close modal buttons
    document.getElementById('closeModalBtn').addEventListener('click', closeModal);
    document.getElementById('cancelBtn').addEventListener('click', closeModal);

    // Form submission
    document.getElementById('activityForm').addEventListener('submit', handleFormSubmit);

    // Filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            currentFilter = e.target.dataset.filter;
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            filterActivities();
        });
    });

    // Success modal close
    document.getElementById('closeSuccessBtn').addEventListener('click', closeSuccessModal);

    // Close modals when clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });
}

// Render activities
function renderActivities() {
    const activityList = document.getElementById('activityList');
    
    if (activities.length === 0) {
        activityList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🏃</div>
                <h3>No activities yet</h3>
                <p>Start logging your activities to track your progress!</p>
            </div>
        `;
        return;
    }

    activityList.innerHTML = activities.map(activity => `
        <div class="activity-card" data-time="${activity.time}">
            <div class="activity-info">
                <div class="activity-name">${activity.name}</div>
                <div class="activity-details">
                    <span>⏱️ ${activity.duration} minutes</span>
                    <span>🔥 ${activity.calories} calories</span>
                </div>
                <div class="activity-time-badge ${activity.time}">
                    ${activity.time.charAt(0).toUpperCase() + activity.time.slice(1)}
                </div>
            </div>
            <button class="delete-btn" onclick="deleteActivity(${activity.id})">Delete</button>
        </div>
    `).join('');
}

// Filter activities
function filterActivities() {
    const activityCards = document.querySelectorAll('.activity-card');
    
    activityCards.forEach(card => {
        if (currentFilter === 'all') {
            card.classList.remove('hidden');
        } else {
            if (card.dataset.time === currentFilter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        }
    });
}

// Open modal
function openModal() {
    document.getElementById('addActivityModal').classList.add('active');
    document.getElementById('activityForm').reset();
    clearErrors();
}

// Close modal
function closeModal() {
    document.getElementById('addActivityModal').classList.remove('active');
}

// Close success modal
function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
}

// Clear error messages
function clearErrors() {
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });
}

// Validate form
function validateForm(formData) {
    let isValid = true;
    clearErrors();

    // Validate activity name
    if (!formData.name.trim()) {
        document.getElementById('nameError').textContent = 'Activity name is required';
        isValid = false;
    } else if (formData.name.trim().length < 3) {
        document.getElementById('nameError').textContent = 'Activity name must be at least 3 characters';
        isValid = false;
    }

    // Validate duration
    if (!formData.duration || formData.duration < 1) {
        document.getElementById('durationError').textContent = 'Duration must be at least 1 minute';
        isValid = false;
    } else if (formData.duration > 300) {
        document.getElementById('durationError').textContent = 'Duration cannot exceed 300 minutes';
        isValid = false;
    }

    // Validate calories
    if (!formData.calories || formData.calories < 1) {
        document.getElementById('caloriesError').textContent = 'Calories must be at least 1';
        isValid = false;
    } else if (formData.calories > 5000) {
        document.getElementById('caloriesError').textContent = 'Calories cannot exceed 5000';
        isValid = false;
    }

    // Validate time
    if (!formData.time) {
        document.getElementById('timeError').textContent = 'Please select a time of day';
        isValid = false;
    }

    return isValid;
}

// Handle form submission
function handleFormSubmit(e) {
    e.preventDefault();

    const formData = {
        name: document.getElementById('activityName').value,
        duration: parseInt(document.getElementById('activityDuration').value),
        calories: parseInt(document.getElementById('activityCalories').value),
        time: document.getElementById('activityTime').value
    };

    if (!validateForm(formData)) {
        return;
    }

    // Add activity
    const newActivity = {
        id: Date.now(),
        name: formData.name.trim(),
        duration: formData.duration,
        calories: formData.calories,
        time: formData.time,
        timestamp: new Date()
    };

    activities.unshift(newActivity);
    saveActivitiesToStorage();
    renderActivities();
    closeModal();

    // Show success modal
    document.getElementById('successModal').classList.add('active');
}

// Delete activity
function deleteActivity(id) {
    if (confirm('Are you sure you want to delete this activity?')) {
        activities = activities.filter(activity => activity.id !== id);
        saveActivitiesToStorage();
        renderActivities();
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initActivityLog);
