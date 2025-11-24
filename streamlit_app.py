import streamlit as st
from datetime import datetime
import json

# Page configuration
st.set_page_config(
    page_title="💰 Expense Tracker",
    page_icon="💰",
    layout="wide",
    initial_sidebar_state="collapsed"
)

# Custom CSS for better styling
st.markdown("""
    <style>
    .main {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 2rem;
    }
    .stApp {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .balance-card {
        background: white;
        border-radius: 15px;
        padding: 2rem;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        margin-bottom: 1.5rem;
    }
    .income-expense-card {
        background: white;
        border-radius: 15px;
        padding: 1.5rem;
        text-align: center;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    .transaction-card {
        background: white;
        border-radius: 10px;
        padding: 1rem;
        margin-bottom: 0.5rem;
        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05);
    }
    .add-transaction-card {
        background: white;
        border-radius: 15px;
        padding: 2rem;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    }
    </style>
""", unsafe_allow_html=True)

# Initialize session state
if 'transactions' not in st.session_state:
    st.session_state.transactions = []

# Helper functions
def format_currency(amount):
    """Format amount as currency"""
    return f"${amount:,.2f}"

def format_date(date_string):
    """Format date string"""
    try:
        date = datetime.fromisoformat(date_string)
        return date.strftime("%b %d, %Y")
    except:
        return date_string

def calculate_balance(transactions):
    """Calculate total balance"""
    balance = 0
    for transaction in transactions:
        if transaction['type'] == 'income':
            balance += transaction['amount']
        else:
            balance -= transaction['amount']
    return balance

def calculate_income(transactions):
    """Calculate total income"""
    return sum(t['amount'] for t in transactions if t['type'] == 'income')

def calculate_expenses(transactions):
    """Calculate total expenses"""
    return sum(t['amount'] for t in transactions if t['type'] == 'expense')

# Header
st.markdown("""
    <div style="text-align: center; margin-bottom: 2rem;">
        <h1 style="font-size: 3rem; font-weight: 700; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                    -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;">
            💰 Expense Tracker
        </h1>
        <p style="font-size: 1.2rem; color: rgba(255, 255, 255, 0.9);">
            Keep track of your income and expenses
        </p>
    </div>
""", unsafe_allow_html=True)

# Main container
container = st.container()

with container:
    # Balance Display
    balance = calculate_balance(st.session_state.transactions)
    balance_color = "#28a745" if balance >= 0 else "#dc3545"
    
    st.markdown(f"""
        <div class="balance-card">
            <h2 style="color: #555; font-size: 1.5rem; margin-bottom: 1rem;">Your Balance</h2>
            <h1 style="font-size: 3rem; font-weight: 700; color: {balance_color}; margin: 0;">
                {format_currency(balance)}
            </h1>
            <div style="width: 60px; height: 4px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                        margin: 1rem auto 0; border-radius: 2px;"></div>
        </div>
    """, unsafe_allow_html=True)
    
    # Income and Expenses
    income = calculate_income(st.session_state.transactions)
    expenses = calculate_expenses(st.session_state.transactions)
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.markdown(f"""
            <div class="income-expense-card" style="border-top: 4px solid #28a745; 
                    background: linear-gradient(135deg, #f8fff9 0%, #ffffff 100%);">
                <h3 style="color: #28a745; font-size: 1.3rem; margin-bottom: 1rem;">💚 Income</h3>
                <p style="color: #28a745; font-size: 2rem; font-weight: 700; margin: 0;">
                    {format_currency(income)}
                </p>
            </div>
        """, unsafe_allow_html=True)
    
    with col2:
        st.markdown(f"""
            <div class="income-expense-card" style="border-top: 4px solid #dc3545;
                    background: linear-gradient(135deg, #fff8f8 0%, #ffffff 100%);">
                <h3 style="color: #dc3545; font-size: 1.3rem; margin-bottom: 1rem;">❌ Expenses</h3>
                <p style="color: #dc3545; font-size: 2rem; font-weight: 700; margin: 0;">
                    {format_currency(expenses)}
                </p>
            </div>
        """, unsafe_allow_html=True)
    
    st.markdown("<br>", unsafe_allow_html=True)
    
    # Main content area
    col3, col4 = st.columns([1.5, 1])
    
    with col3:
        # Transaction History
        st.markdown("### Transaction History")
        
        if len(st.session_state.transactions) == 0:
            st.info("No transactions yet. Add your first transaction!")
        else:
            # Display transactions in reverse order (newest first)
            for idx, transaction in enumerate(reversed(st.session_state.transactions)):
                is_income = transaction['type'] == 'income'
                bg_color = '#f8fff9' if is_income else '#fff8f8'
                border_color = '#28a745' if is_income else '#dc3545'
                emoji = '💚' if is_income else '❌'
                sign = '+' if is_income else '-'
                amount_color = '#28a745' if is_income else '#dc3545'
                
                # Use columns for better layout
                col_info, col_delete = st.columns([10, 1])
                
                with col_info:
                    st.markdown(f"""
                        <div class="transaction-card" style="background: {bg_color}; border: 2px solid {border_color};">
                            <div style="display: flex; justify-content: space-between; align-items: center;">
                                <div style="flex: 1;">
                                    <div style="display: flex; align-items: center; margin-bottom: 0.5rem;">
                                        <span style="font-size: 1.2rem; margin-right: 0.5rem; color: {amount_color};">
                                            {emoji}
                                        </span>
                                        <h4 style="margin: 0; color: #333; font-size: 1.1rem;">
                                            {transaction['text']}
                                        </h4>
                                    </div>
                                    <div style="display: flex; justify-content: space-between; align-items: center;">
                                        <small style="color: #6c757d; font-size: 0.85rem;">
                                            {format_date(transaction['date'])}
                                        </small>
                                        <span style="font-size: 1.1rem; font-weight: 600; color: {amount_color};">
                                            {sign}{format_currency(transaction['amount'])}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    """, unsafe_allow_html=True)
                
                with col_delete:
                    st.markdown("<br>", unsafe_allow_html=True)  # Align button vertically
                    if st.button("🗑️", key=f"delete_{transaction['id']}", 
                                help="Delete this transaction", use_container_width=True):
                        st.session_state.transactions = [
                            t for t in st.session_state.transactions 
                            if t['id'] != transaction['id']
                        ]
                        st.rerun()
    
    with col4:
        # Add Transaction Form
        st.markdown("### Add New Transaction")
        
        with st.form("add_transaction_form", clear_on_submit=True):
            text = st.text_input("Description", placeholder="Enter description...")
            amount = st.number_input("Amount", min_value=0.01, step=0.01, format="%.2f")
            transaction_type = st.selectbox("Transaction Type", ["Expense", "Income"])
            
            submitted = st.form_submit_button(
                f"{'➕ Add Income' if transaction_type == 'Income' else '➖ Add Expense'}",
                use_container_width=True
            )
            
            if submitted:
                if not text.strip():
                    st.error("Please add a description")
                elif amount <= 0:
                    st.error("Please enter a valid amount")
                else:
                    # Generate unique ID
                    max_id = max([t['id'] for t in st.session_state.transactions], default=0)
                    new_transaction = {
                        'id': max_id + 1,
                        'text': text.strip(),
                        'amount': float(amount),
                        'type': transaction_type.lower(),
                        'date': datetime.now().isoformat()
                    }
                    st.session_state.transactions.append(new_transaction)
                    st.success("Transaction added successfully!")
                    st.rerun()
        
        st.markdown("""
            <div style="text-align: center; margin-top: 1rem;">
                <small style="color: #6c757d;">
                    💡 Tip: All transactions are saved in your session
                </small>
            </div>
        """, unsafe_allow_html=True)

# Footer
st.markdown("""
    <div style="text-align: center; margin-top: 3rem; padding: 1rem; color: rgba(255, 255, 255, 0.8);">
        <small>Built with Streamlit 💙</small>
    </div>
""", unsafe_allow_html=True)

