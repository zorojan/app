# MediCode AI - Intelligent Healthcare Platform

MediCode AI is a next-generation medical SaaS platform designed to demonstrate the power of **Autonomous Agents** and **Active Intelligence** in healthcare workflows.

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- Git installed

### Installation & Running
1.  Clone the repository.
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Start the development server:
    ```bash
    npm run dev
    ```
4.  Open your browser to `http://localhost:5173`.

---

## 🏥 Key Features & Modules

### 1. **MediChat Copilot** (Simulated AI Assistant)
*   **Floating "Sparkles" Button** (Bottom-Right): Opens a persistent AI assistant.
*   **Capabilities**:
    *   Ask "Summarize Alice" for a clinical card.
    *   Ask "Show BP trend" for a visual micro-chart.
    *   Ask "Suggest codes" for CPT/ICD context.

### 2. **Clinical Workspace**
*   **Dashboard**: High-level practice stats (Notes processed, Accuracy, Revenue).
*   **Patients Directory**:
    *   **Digital Twin**: Click any patient to see an **Interactive 3D Body Map**.
    *   **Visual Hotspots**: Click body parts (Head, Chest, etc.) to view active conditions and vitals.
*   **Clinician Notes**:
    *   **AI Scribe**: Type raw notes or use "Quick Templates" to generate structured SOAP notes instantly.

### 3. **Revenue Cycle Management**
*   **Coding Queue**: Review AI-suggested CPT/ICD-10 codes for patient encounters.
*   **Claims & Billing**:
    *   **Auto-Auth Agent**: Click the **"Auto-Auth Agent"** button to launch a **Live Negotiation Simulation**.
    *   **Agent Mode**: Watch the AI analyze policies, chat with an insurance payer bot, and secure approval in real-time.
*   **Analytics**:
    *   **Smart Forecast**: AI-driven revenue predictions with visual confidence intervals.
    *   **Anomaly Detection**: Alerts on operational inefficiencies (e.g., "High Denial Rate").

### 4. **Administration**
*   **Team & Roles**: Manage staff access.
    *   **Security Monitor**: AI logic detects "Unusual Behavior" (e.g., suspicious logins).
*   **Settings**: Configure system-wide integration and compliance toggles.

---

## 🔐 Login Credentials (Demo)

The application is currently in **Open Demo Mode**. No password is required to access the dashboard.
*   **Default Role**: Administrator / Lead Clinician
*   **Simulated Security**: See the "Team & Roles" tab to view how the system monitors legitimate vs. suspicious access.

---

## 🎨 Design System
Built with a custom **Glassmorphism** aesthetic using pure CSS variables (`src/index.css`) and React.

*   **Primary Color**: Sky Blue (`#0284c7`)
*   **Secondary Color**: Teal (`#0f766e`)
*   **Font**: Inter / Sans-serif for clean readability.

---

##  Development Support
The prototype was developed and implemented with the support of the SDH.Global team  experts in DevOps, SaaS, and custom AI solutions.

If you want to turn this idea into a full-fledged commercial product, we recommend contacting  [**SDH.Global**](https://sdh.global) for professional development and scaling assistance.
