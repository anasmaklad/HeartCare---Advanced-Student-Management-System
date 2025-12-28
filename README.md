
# HeartCare - Advanced Student Management System

## 🌟 Overview
**HeartCare** is a sophisticated special education management platform specifically designed for students with hearing impairments. Developed as a graduation project, it combines robust student data management with cutting-edge AI-powered medical report analysis and real-time data visualization.

The application serves as a central hub for educators, administrators, and parents to monitor clinical progress, academic performance, and treatment plans in a unified, secure environment.

## 🚀 Key Features
- **AI Medical Report Analyzer**: Integration with Google Gemini AI to automatically parse and extract clinical data (dB levels, diagnoses, treatment plans) from medical documents.
- **Role-Based Access Control (RBAC)**: Secure access portals for Admins, Teachers, and Students with tailored permissions.
- **Advanced Data Analytics**: Interactive dashboards featuring Recharts to visualize demographic trends, hearing loss severity, and attendance risks.
- **Clinical History Tracking**: A chronological timeline of medical assessments and hearing sensitivity changes.
- **Responsive UI/UX**: A modern, mobile-first design built with React 19 and Tailwind CSS, prioritizing accessibility and ease of use.
- **Data Portability**: Built-in functionality to export student records as JSON for backups or external reporting.

## 🛠️ Technology Stack
- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **AI Engine**: Google Gemini API (@google/genai)
- **State Management**: React Context & Hooks
- **Persistence**: Browser Local Storage API

## 📦 Installation & Setup

To get this project running locally:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/anasmaklad/HeartCare---Advanced-Student-Management-System.git
   cd HeartCare---Advanced-Student-Management-System
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start Development Server**:
   ```bash
   npm run dev
   ```

## 🔐 Credentials
Use the following credentials to access the different roles:
- **Admin**: `admin` / `admin123`
- **Teacher**: `teacher` / `teacher123`
- **Student**: `student` / `student123`

## 🏥 Clinical Context
The system uses the standard decibel (dB) scale to categorize hearing impairment:
- **0-25 dB**: Normal
- **26-40 dB**: Mild
- **41-55 dB**: Moderate
- **56-70 dB**: Moderately Severe
- **71-90 dB**: Severe
- **91+ dB**: Profound

## 📜 License
This project is part of a Graduation Program. Distributed under the MIT License. See `LICENSE` for more information.

---
*Developed with ❤️ for inclusive education by Anas Maklad.*
