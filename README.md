# Pashu Swasthya Suraksha

A comprehensive Next.js frontend application for animal health data management, analytics, and compliance monitoring.

## Features

### 🔐 Authentication & User Management
- **Login/Signup Forms**: Complete authentication UI with form validation
- **Role-based Access**: Toggle between User and Auditor views
- **Form Validation**: Client-side validation with react-hook-form
- **Secure UI**: Password visibility toggle, email format validation

### 📊 Animal Health Data Entry & Management
- **Responsive Data Entry Form**: Mobile-friendly form for submitting animal health entries
- **Validation Engine**: 
  - Required field validation
  - Email format validation
  - Cost range validation (positive numbers, max ₹1M)
  - Date validation (no future dates)
  - Character limits for descriptions
- **Real-time Validation**: Instant feedback on form errors
- **High-cost Alerts**: Automatic warnings for treatments > ₹10,000

### 📈 Analytics & Visualization
- **Interactive Dashboard**: Comprehensive analytics with recharts
- **Chart Types**:
  - Line charts for trends
  - Area charts for monthly data
  - Pie charts for category distribution
  - Bar charts for status overview
- **Key Metrics**: Total entries, amounts, pending reviews, high-value entries
- **Responsive Design**: Works on mobile and desktop

### 🚨 Animal Health Alerts & Compliance
- **Alert System**: Real-time alerts for validation failures and compliance issues
- **Alert Types**: Error, Warning, Success, Info
- **Compliance Monitoring**: Automated checks for high-cost treatments and programs
- **Alert Management**: Mark alerts as resolved, filter by type/status
- **Auditor Guidelines**: Animal health compliance rules and thresholds display

### 📋 Reporting & Export
- **Data Table**: Sortable, filterable table of all entries
- **Advanced Filtering**: By status, category, date range, search terms
- **CSV Export**: One-click export to CSV with papaparse
- **Status Management**: Update entry status (pending/approved/rejected)
- **Audit Trail**: Complete history of all data entries

### 🔍 Auditor/Regulator View
- **Read-only Dashboard**: Specialized view for auditors
- **Compliance Focus**: Enhanced monitoring and reporting capabilities
- **Role Toggle**: Easy switching between user and auditor modes
- **Audit Reports**: Comprehensive reporting for regulatory compliance

## Technology Stack

- **Framework**: Next.js 15 with App Router
- **UI Library**: React 18
- **Styling**: TailwindCSS
- **Charts**: Recharts
- **Forms**: React Hook Form
- **Icons**: Lucide React
- **CSV Export**: PapaParse
- **TypeScript**: Full type safety

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd sih
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Usage

1. **Authentication**: Start by creating an account or logging in
2. **Data Entry**: Navigate to "Data Entry" to submit new entries
3. **Analytics**: View the dashboard for insights and trends
4. **Alerts**: Check the alerts page for compliance notifications
5. **Reports**: Export data and manage entries in the reports section
6. **Role Switch**: Use the toggle to switch between User and Auditor views

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── data-entry/        # Data entry page
│   ├── analytics/         # Analytics dashboard
│   ├── alerts/           # Alerts and compliance
│   ├── reports/          # Reporting and export
│   └── layout.tsx        # Root layout
├── components/            # React components
│   ├── Navigation.tsx    # Main navigation
│   ├── AuthForm.tsx      # Authentication forms
│   ├── DataEntryForm.tsx # Data entry form
│   ├── AnalyticsDashboard.tsx # Analytics with charts
│   ├── AlertsCompliance.tsx # Alerts system
│   └── ReportingExport.tsx # Reporting and export
└── contexts/
    └── DataContext.tsx   # Global state management
```

## Key Features Implementation

### State Management
- **Context API**: Centralized state management for data, alerts, and user roles
- **In-memory Storage**: Simulated database with localStorage persistence
- **Real-time Updates**: Immediate UI updates on data changes

### Form Validation
- **React Hook Form**: Efficient form handling with minimal re-renders
- **Custom Validation**: Business rules for amounts, dates, and formats
- **Error Handling**: Comprehensive error messages and validation feedback

### Responsive Design
- **Mobile-first**: Optimized for mobile devices
- **TailwindCSS**: Utility-first CSS framework
- **Grid Layouts**: Flexible grid systems for different screen sizes
- **Touch-friendly**: Large touch targets for mobile interaction

### Data Visualization
- **Recharts**: Professional chart library
- **Interactive Charts**: Hover effects, tooltips, and legends
- **Responsive Charts**: Automatically adjust to container size
- **Multiple Chart Types**: Line, area, pie, and bar charts

## Future Enhancements

- **Backend Integration**: Replace in-memory storage with Supabase
- **Real Authentication**: Implement proper auth with Supabase Auth
- **Advanced Analytics**: More sophisticated reporting and insights
- **Data Validation**: Server-side validation and business rules
- **Audit Logging**: Complete audit trail for all actions
- **Notifications**: Real-time notifications and email alerts
- **Data Import**: Bulk data import capabilities
- **API Integration**: RESTful API for data operations

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Code Quality

- **TypeScript**: Full type safety throughout the application
- **ESLint**: Code linting and formatting
- **Component Architecture**: Reusable, composable components
- **Error Boundaries**: Graceful error handling

## License

This project is licensed under the MIT License.