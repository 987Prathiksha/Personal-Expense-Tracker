# 💰 Personal Expense Tracker

A smart and user-friendly Personal Expense Tracker designed to help users manage their finances, track income and expenses, monitor budgets, and gain insights into their spending habits.

The application features an interactive dashboard, visual analytics, secure user authentication, and an AI-powered chatbot that provides personalized financial insights and saving suggestions.

## ✨ Features

- **User Authentication** – Secure registration and login system.
- **Dashboard** – View total balance, income, and expenses.
- **Transaction Management** – Add, edit, delete, and manage transactions.
- **Category-Based Tracking** – Organize expenses into different categories.
- **Smart Analytics** – Visualize spending patterns using interactive charts.
- **Monthly Budget** – Set budgets and monitor spending limits.
- **Savings Goal** – Set and track personal savings targets.
- **AI Financial Assistant** – Ask questions about spending and receive personalized financial insights.
- **Smart Spending Insights** – Identify top spending categories and analyze financial habits.
- **Dark Mode** – Switch between light and dark themes.
- **Search & Filters** – Filter transactions by category, type, and date.
- **CSV Export** – Download transaction records.
- **Reports** – Generate date-range reports and print or save them as PDF.
- **Data Backup** – Export and restore financial data using JSON.

## 🛠️ Tech Stack

**Frontend**
- HTML
- CSS
- JavaScript
- Chart.js

**Backend**
- Node.js
- Express.js
- REST API

**Database**
- SQLite

**Authentication & Security**
- Express Session
- bcrypt
- dotenv

**AI Integration**
- OpenAI API

## 📂 Project Structure

```text
Personal-Expense-Tracker/
│
├── index.html
├── server.js
├── package.json
├── package-lock.json
├── .env
├── .gitignore
└── database.db
```

> Note: `.env`, `node_modules`, and `database.db` should not be uploaded to GitHub.

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the Project Folder

```bash
cd Personal-Expense-Tracker
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory:

```env
OPENAI_API_KEY=your_openai_api_key
PORT=5000
SESSION_SECRET=your_secret_key
```

Replace the placeholder with your own API key and secret.

### 5. Start the Backend Server

```bash
node server.js
```

The backend will run at:

`http://localhost:5000`

### 6. Run the Frontend

Open `index.html` using VS Code Live Server.

## 🤖 AI Financial Assistant

The application includes an AI-powered chatbot that can:

- Analyze income and expenses.
- Answer questions about spending habits.
- Identify major spending categories.
- Provide personalized saving suggestions.
- Help users understand their financial activity.

## 🔐 Security

- Passwords are hashed using bcrypt.
- User sessions are managed using Express Session.
- Financial records are associated with individual user accounts.
- API keys and sensitive environment variables are kept outside the source code.

## 🚀 Future Enhancements

- Advanced financial forecasting.
- Recurring transaction reminders.
- More detailed monthly and yearly analytics.
- Downloadable financial statements.
- Enhanced AI-powered budgeting recommendations.

## 👩‍💻 Author

**Pratheeksha D**

Computer Science Engineering Student

Interested in Artificial Intelligence, Machine Learning, Full-Stack Development, and building practical software solutions.

---

⭐ If you find this project interesting, consider giving the repository a star!
