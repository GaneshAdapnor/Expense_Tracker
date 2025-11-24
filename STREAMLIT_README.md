# 💰 Expense Tracker - Streamlit Version

A modern, responsive Streamlit application for tracking personal income and expenses with session-based persistence.

## ✨ Features

- **Track Income & Expenses**: Add and categorize financial transactions
- **Real-time Balance**: See your current financial status at a glance
- **Income/Expense Summary**: Visual breakdown of your financial flow
- **Transaction History**: Complete list of all transactions with dates
- **Session Storage**: All data is saved in your Streamlit session
- **Responsive Design**: Beautiful gradient design with modern UI
- **Delete Transactions**: Remove unwanted transactions easily

## 🚀 Getting Started

### Prerequisites

- Python 3.7 or higher
- pip package manager

### Installation

1. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

2. **Run the Streamlit app**:
   ```bash
   streamlit run streamlit_app.py
   ```

3. **Open your browser** - Streamlit will automatically open the app (usually at `http://localhost:8501`)

## 📱 How to Use

### Adding Transactions
1. Fill in the transaction description
2. Enter the amount
3. Select transaction type (Income or Expense)
4. Click "Add Income" or "Add Expense"

### Managing Transactions
- View all transactions in the Transaction History section
- Delete transactions using the 🗑️ button
- All changes are saved in your Streamlit session

### Understanding Your Finances
- **Balance**: Shows your current net worth (income - expenses)
- **Income**: Total of all income transactions
- **Expenses**: Total of all expense transactions

## 🛠️ Built With

- **Streamlit** - Python web framework
- **Python 3** - Programming language
- **Session State** - Data persistence during session

## 🚀 Deployment

### Deploy to Streamlit Cloud (Free)

1. **Push your code to GitHub**
   - Create a new repository
   - Push your code including `streamlit_app.py` and `requirements.txt`

2. **Deploy on Streamlit Cloud**
   - Go to [share.streamlit.io](https://share.streamlit.io)
   - Sign in with GitHub
   - Click "New app"
   - Select your repository and branch
   - Set the main file path to `streamlit_app.py`
   - Click "Deploy"

3. **Your app is live!** 🎉

### Alternative Deployment Options

- **Heroku** - Deploy as a web app
- **AWS EC2** - Self-hosted deployment
- **Docker** - Containerized deployment
- **Any Python hosting service** that supports Streamlit

## 📁 Project Structure

```
expense-tracker/
├── streamlit_app.py      # Main Streamlit application
├── requirements.txt      # Python dependencies
├── STREAMLIT_README.md   # This file
└── ...                   # Original React files (still available)
```

## 💾 Data Storage

All transaction data is stored in Streamlit's session state, which means:
- ✅ Data persists during your session
- ✅ No account creation required
- ⚠️ Data is session-based (cleared when session ends)
- ⚠️ Each browser session has its own data

## 🎨 Customization

The app uses Streamlit's built-in components and custom CSS. You can easily customize:
- Color schemes in the CSS section
- Layout and spacing
- Component styling
- Add more features like categories, charts, etc.

## 🔧 Available Commands

- `streamlit run streamlit_app.py` - Run the app locally
- `streamlit run streamlit_app.py --server.port 8502` - Run on custom port

## 📝 Notes

- This is a Streamlit version of the original React Expense Tracker
- The original React version is still available in the `src/` directory
- Both versions can coexist in the same project

## 🤝 Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

---

**Happy Budgeting! 💰📊**

