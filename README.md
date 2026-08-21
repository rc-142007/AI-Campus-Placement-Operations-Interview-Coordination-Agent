# Premium AI Campus Placement Operations Dashboard

A sophisticated, responsive **React + Vite + Tailwind CSS** dashboard for managing campus placement operations with real-time insights, AI agent activity monitoring, and intuitive placement pipeline management.

## 🎯 Features

### Dashboard Overview
- **KPI Cards**: Placement metrics (students placed, average package, active JDs, etc.)
- **Company Cards**: Active companies with job descriptions, offers, and average CTC
- **Real-time Statistics**: Placement rate, internship rate, highest/lowest packages

### Placement Pipeline
- **Interactive Pipeline Visualization**: 6-stage placement flow (JD → Eligibility → Matching → Scheduling → Interview → Offers)
- **JD Management**: Detailed job description cards with position tracking, required skills, and application status
- **Student Matching**: AI-powered student-to-JD matching with match scores and reasoning
- **Eligibility Tracking**: Automated eligibility verification against JD requirements

### Interview Management
- **Interview Schedule**: Comprehensive scheduling with date/time, room allocation, and panel assignment
- **Conflict Resolution**: Intelligent alerts for scheduling conflicts with suggested resolutions
- **Room & Panel Allocation**: Visual display of interview logistics

### AI Agent Activity
- **Eligibility Agent**: Processes and verifies student eligibility
- **Matching Agent**: Generates optimal student-to-JD matches
- **Scheduling Agent**: Coordinates interview scheduling
- **Negotiation Agent**: Handles offer negotiations
- **Notification Agent**: Sends timely communications
- **Activity Feed**: Real-time monitoring of agent tasks and status

### Notifications & Alerts
- **Notification Center**: Centralized notification management with filtering
- **Conflict Alerts**: High, medium, and low severity alerts with resolution suggestions
- **Preference Management**: Customizable notification preferences

### Analytics & Insights
- **Skill Gap Analysis**: Demand vs. supply visualization for critical skills
- **Placement Funnel**: Conversion metrics across placement stages
- **Trend Analysis**: Historical placement data and patterns

## 🏗️ Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Sidebar.jsx          # Main navigation sidebar
│   │   └── Header.jsx           # Top header with search and notifications
│   ├── dashboard/
│   │   ├── KPICard.jsx          # Key performance indicator cards
│   │   └── CompanyCard.jsx      # Company profile cards
│   ├── pipeline/
│   │   ├── PipelineStage.jsx    # Pipeline stage selector
│   │   ├── JDCard.jsx           # Job description cards
│   │   ├── StudentCard.jsx      # Student profile with match score
│   │   └── ScheduleCard.jsx     # Interview schedule cards
│   ├── notifications/
│   │   ├── ConflictAlert.jsx    # Conflict and alert management
│   │   └── NotificationCenter.jsx # Notification hub
│   ├── feed/
│   │   └── AgentActivityFeed.jsx # AI agent activity monitor
│   └── analytics/
│       └── SkillGapChart.jsx    # Skill demand/supply analysis
├── pages/
│   └── Dashboard.jsx            # Main dashboard container
├── data/
│   └── mockData.js              # Comprehensive mock dataset
├── App.jsx                       # Root application component
├── App.css                       # Global and responsive styles
├── index.css                     # Tailwind directives and utilities
└── main.jsx                      # React entry point
```

## 🎨 Design System

### Color Palette
- **Primary**: Accent Blue (#2563eb)
- **Success**: Emerald (#10b981)
- **Warning**: Amber (#f59e0b)
- **Error**: Rose (#f43f5e)
- **Neutral**: Neutral Scale (50-900)

### Design Elements
- **Subtle Skeuomorphism**: Minimal physical depth with soft shadows
- **Glass Effects**: Restrained backdrop blur for elevated cards
- **Micro-interactions**: Smooth transitions and hover states
- **Tactile Buttons**: Raised buttons with active/inset states
- **Consistent Spacing**: 4px-based spacing scale
- **Academic-Tech Feel**: Clean typography and calm aesthetics

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will be available at `http://localhost:5175/`

### Build for Production

```bash
npm run build
```

## 📊 Mock Data

The application uses comprehensive mock data in `src/data/mockData.js` that can be easily replaced with API calls.

## 🔧 Customization

- Modify `tailwind.config.js` for theme changes
- Update `src/index.css` for component styling
- Replace mock data with API calls without restructuring components

## 🛠️ Tech Stack

- **React 18**: Component-based UI framework
- **Vite**: Lightning-fast build tool
- **Tailwind CSS**: Utility-first CSS framework

---

Built for premium campus placement operations.
