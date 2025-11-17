# FitTrack Pro — Personal Fitness & Wellness Dashboard

A modern, fully client-side fitness tracking dashboard built with pure HTML, CSS, and JavaScript (ES6+). No frameworks, no backend, no databases—just clean, efficient code.

## 🚀 Features

### Page 1: Daily Wellness Overview (`index.html`)
- **Dashboard-style layout** with three main metrics:
  - 👟 Steps Taken
  - 🔥 Calories Burned
  - 💧 Water Intake
- **Circular progress meters** with smooth CSS animations
- **Live clock** that updates every second
- Additional stats: Active Minutes, Distance, Heart Rate, Sleep
- All data loaded from JavaScript objects

### Page 2: Activity Log (`activity.html`)
- **Daily activity list** with detailed information
- **Client-side filtering**: View activities by Morning / Afternoon / Evening
- **Add Activity Form** with:
  - Activity Name (validated)
  - Duration in minutes (validated)
  - Calories Burned (validated)
  - Time of Day selection
- **JavaScript validation** for all form fields
- **Custom success modal** confirms "Activity Added Successfully"
- **Delete functionality** for activities
- Activities persist in `localStorage`

### Page 3: Meal Planner (`meals.html`)
- **Four meal sections**: Breakfast, Lunch, Dinner, Snacks
- Pre-loaded meals with nutritional information
- **Add/Remove meals** dynamically
- Each meal displays:
  - Calories
  - Protein (g)
  - Carbohydrates (g)
  - Fats (g)
- **Automatic calorie recalculation** for each meal and total daily intake
- **Nutrition summary bars** showing daily protein, carbs, and fats
- Data persists in `localStorage`

### Page 4: Insights & Summary (`insights.html`)
- **Weekly statistics overview**:
  - Total Activities
  - Calories Burned
  - Active Minutes
  - Goals Met
- **Bar chart visualizations** (no external libraries):
  - Weekly Activities Chart
  - Weekly Calories Chart
- **Activity Type Breakdown** showing most performed activities
- **Download Summary** button (generates and downloads a text summary)
- **Reset Dashboard** button to clear all localStorage/sessionStorage data
- Confirmation modal for reset action

## 🛠️ Technical Implementation

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: 
  - CSS Grid & Flexbox for layouts
  - CSS Variables for theming
  - CSS Animations for smooth transitions
  - Custom progress rings using SVG
- **JavaScript (ES6+)**:
  - Arrow functions
  - Template literals
  - LocalStorage API
  - SessionStorage API
  - DOM manipulation
  - Event listeners
  - Form validation

### Key Features
- ✅ **No external frameworks or libraries**
- ✅ **Fully responsive design**
- ✅ **Data persistence** using localStorage
- ✅ **Custom modal overlays** (no alerts/confirms except for dangerous actions)
- ✅ **Client-side form validation**
- ✅ **Smooth animations and transitions**
- ✅ **Dynamic DOM updates**
- ✅ **Works on static hosting platforms**

## 📁 File Structure

```
webtech project/
│
├── index.html          # Page 1: Daily Wellness Overview
├── activity.html       # Page 2: Activity Log
├── meals.html          # Page 3: Meal Planner
├── insights.html       # Page 4: Insights & Summary
│
├── styles.css          # Global styles for all pages
│
├── dashboard.js        # JavaScript for Daily Wellness
├── activity.js         # JavaScript for Activity Log
├── meals.js           # JavaScript for Meal Planner
├── insights.js        # JavaScript for Insights & Summary
│
└── README.md          # This file
```

## 🚦 Getting Started

### Option 1: Open Directly
1. Open `index.html` in any modern web browser
2. Navigate between pages using the navigation menu

### Option 2: Local Server (Recommended)
1. Navigate to the project directory in terminal:
   ```bash
   cd "/Users/protyoyadatta/Downloads/webtech project"
   ```

2. Start a simple HTTP server:
   
   **Python 3:**
   ```bash
   python3 -m http.server 8000
   ```
   
   **Python 2:**
   ```bash
   python -m SimpleHTTPServer 8000
   ```
   
   **Node.js (with http-server):**
   ```bash
   npx http-server -p 8000
   ```

3. Open your browser and navigate to:
   ```
   http://localhost:8000
   ```

### Option 3: VS Code Live Server
1. Install the "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"

## 💡 Usage Guide

### Dashboard
- View your daily wellness metrics at a glance
- Progress rings show percentage of goals achieved
- Watch the live clock update in real-time

### Activity Log
- Click **"+ Add Activity"** to log a new workout
- Fill in all required fields (marked with *)
- Select the time of day for the activity
- Use filter buttons to view activities by time
- Delete activities you no longer want to track

### Meal Planner
- Each meal section has pre-loaded meals
- Click **"+ Add Meal"** to add custom meals
- Enter nutritional information for accurate tracking
- Remove meals by clicking the × button
- Watch the total calories update automatically
- Monitor your daily nutrition balance with the progress bars

### Insights & Summary
- View weekly statistics and charts
- Analyze activity patterns throughout the week
- See which activities you perform most often
- Click **"📥 Download Summary"** to export your data
- Click **"🔄 Reset Dashboard"** to clear all data (use with caution!)

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary-color: #6366f1;
    --primary-dark: #4f46e5;
    --secondary-color: #8b5cf6;
    --success-color: #10b981;
    --danger-color: #ef4444;
    /* ... more variables ... */
}
```

### Modifying Goals
Edit the `dashboardData` object in `dashboard.js`:
```javascript
const dashboardData = {
    stepsGoal: 10000,      // Change steps goal
    caloriesGoal: 2500,    // Change calories goal
    waterGoal: 3,          // Change water goal (liters)
    // ...
};
```

### Adding Default Meals
Edit the `meals` object in `meals.js`:
```javascript
let meals = {
    breakfast: [
        { id: 1, name: 'Your Meal', calories: 300, protein: 20, carbs: 30, fats: 10 }
        // Add more meals...
    ],
    // ...
};
```

## 🌟 Features Highlights

### Animations
- Smooth progress ring animations on dashboard
- Slide-in animations for activity cards
- Fade-in effects for modals
- Scale animations for success icons
- Hover effects on all interactive elements

### Validation
- Activity name: minimum 3 characters, required
- Duration: 1-300 minutes, numeric only
- Calories: 1-5000 calories, numeric only
- Time of day: must be selected
- Real-time error messages below each field

### Data Persistence
- Activities saved in `localStorage`
- Meals saved in `localStorage`
- Data persists across browser sessions
- Can be completely reset from Insights page

### Responsive Design
- Mobile-first approach
- Adapts to all screen sizes
- Touch-friendly buttons and controls
- Readable on small screens

## 🔧 Browser Compatibility

Tested and working on:
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

Requires:
- JavaScript enabled
- LocalStorage enabled
- Modern browser with ES6 support

## 📝 Project Requirements Met

✅ HTML, CSS, JS (ES6+) only  
✅ No external frameworks  
✅ No backend or database  
✅ Dynamic updates through DOM manipulation  
✅ Custom-built modal overlays  
✅ Fully functional on static hosting  
✅ Circular progress meters with CSS animations  
✅ Live clock using JavaScript  
✅ Client-side filtering  
✅ Form validation  
✅ Dynamic calorie recalculation  
✅ Graph-like representations (div bars)  
✅ Download summary (simulated)  
✅ Reset dashboard functionality  

## 🚀 Deployment

This project can be deployed on any static hosting platform:

- **GitHub Pages**
- **Netlify**
- **Vercel**
- **Surge**
- **Firebase Hosting**
- Or any web server

Simply upload all files maintaining the directory structure.

## 📄 License

This project is free to use for educational purposes.

## 👨‍💻 Author

Created as part of Web Technology project requirements.

---

**Enjoy tracking your fitness journey with FitTrack Pro! 💪🏃‍♂️🥗**
