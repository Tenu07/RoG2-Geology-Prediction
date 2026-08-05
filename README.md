# RoG2 - Geology Prediction & Analysis System

An end-to-end Machine Learning web application designed for geology data analysis and real-time geological predictions. Built with a **FastAPI** backend powering an **XGBoost** predictive model and a modern **React** interactive user interface.

---

## 📌 Features

- **Real-Time Predictions:** Instant geological predictions via FastAPI REST endpoints.
- **Interactive UI:** Dynamic dashboard and prediction views built with React, Recharts, and Lucide React.
- **Machine Learning Pipeline:** Includes Exploratory Data Analysis (`EDA.ipynb`) comparing XGBoost, LightGBM, Random Forest, CatBoost, and Linear Regression models.
- **Prediction History & Analytics:** View historical prediction trends and performance metrics.

---

## 🛠️ Tech Stack

### **Backend**
- **Python 3.10+**
- **FastAPI** & **Uvicorn** (RESTful API Server)
- **XGBoost**, **Scikit-learn**, **Joblib** (Machine Learning Model & Data Pipeline)
- **Pandas**, **Numpy** (Data Manipulation)

### **Frontend**
- **React 19**
- **React Router DOM** (Multi-page routing)
- **Axios** (API requests)
- **Recharts** (Data visualization & charting)
- **Lucide React** (Modern icon set)

---

## 📋 Prerequisites

Before setting up the project, ensure you have the following installed on your machine:
- [Python 3.10 or higher](https://www.python.org/downloads/)
- [Node.js (v18 or higher)](https://nodejs.org/) & `npm`
- [Git](https://git-scm.com/)

---

## 🚀 Quick Setup & Installation Guide

Follow these steps to set up and run the project locally on your PC.

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Tenu07/RoG2-Geology-Prediction.git
cd RoG2-Geology-Prediction
```

---

### 2️⃣ Backend Setup (FastAPI)

1. **Create and Activate a Python Virtual Environment (Recommended):**

   - **On Windows (PowerShell):**
     ```powershell
     python -m venv .venv
     .\.venv\Scripts\Activate.ps1
     ```
   - **On macOS/Linux:**
     ```bash
     python3 -m venv .venv
     source .venv/bin/activate
     ```

2. **Install Backend Dependencies:**

   ```bash
   pip install -r requirements.txt
   ```

3. **Start the FastAPI Server:**

   ```bash
   python -m uvicorn app.main:app --reload
   ```

   - The backend server will start at: `http://127.0.0.1:8000`
   - Interactive API documentation (Swagger UI) is available at: `http://127.0.0.1:8000/docs`

---

### 3️⃣ Frontend Setup (React)

Open a **new terminal window** and navigate to the project directory:

1. **Navigate to the `frontend` directory:**

   ```bash
   cd frontend
   ```

2. **Install Frontend Packages:**

   ```bash
   npm install
   ```

3. **Start the React Development Server:**

   ```bash
   npm start
   ```

   - The web app will open automatically at: `http://localhost:3000`

---

## 📂 Project Structure

```text
RoG2-Geology-Prediction/
├── app/
│   └── main.py              # FastAPI application & endpoints
├── frontend/
│   ├── public/              # Static HTML assets & icons
│   ├── src/                 # React components, pages, and styles
│   │   ├── components/      # Navbar, Footer, UI components
│   │   ├── pages/           # Home, Dashboard, History, About, Prediction
│   │   ├── App.js           # App routing & main component
│   │   └── index.js         # React entry point
│   ├── package.json         # Node.js dependencies
│   └── package-lock.json    # Locked dependency tree
├── models/                  # Machine learning models & evaluation metrics
├── EDA.ipynb                # Exploratory Data Analysis & Model Training Notebook
├── requirements.txt         # Python dependencies list
├── .gitignore               # Ignored files (node_modules, .venv, large models)
└── README.md                # Project documentation
```

---

## 📝 License

This project is created for academic and research purposes. Feel free to clone and modify for educational use.
