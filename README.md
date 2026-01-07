# 🚀 **EMI Savings & Loan Optimisation — SigmaValue**

A **professional, analytics-grade, mobile-first EMI optimisation engine** built for SigmaValue.  
This tool helps users understand their **potential EMI savings**, evaluate **balance transfer eligibility**, compute **LTV-based insights**, and make **decision-ready financial choices** in seconds.

👉 **Demo Video:** https://drive.google.com/file/d/12gqd4C_Og6x8BnJxF1W8eVwERemKwnPc/view?usp=sharing

---

## 📌 **Features**

### ✅ **1. User-Friendly Input Module**
Collects only the essential fields to keep friction low:

- Current EMI  
- Outstanding Loan Amount  
- Remaining Tenure (Years)  
- Current Interest Rate (Optional)

---

### ✅ **2. Stage 1 — Potential Market Savings (Without Property Value)**  
Based on assumed market rate improvement (~0.75%), the system computes:

- Current Total Interest Payable  
- Potential EMI @ Market Rate  
- Monthly EMI Saving  
- Total Interest Saved  
- Break-even Period  

Includes **Reality Check** connecting savings to **property value & LTV**.

---

### ✅ **3. Stage 2 — Final Savings with LTV & Property Value**  
After the user inputs property value, system computes:

- **LTV (Loan-to-Value Ratio)**  
- **LVT Zone Classification:**  
  - Low-risk (≤60%)  
  - Eligible (60–75%)  
  - Borderline (75–80%)  
  - High-risk (>80%)  

- **Zone-based Rate Drop**
- **Final EMI**
- **Monthly EMI Saving**
- **Total Interest Saved**
- **Top-up Loan Eligibility**
- **Break-even period**
- **Confidence Score**

Outputs a clear **expert-style decision message**.

---

## 🧠 **System Intelligence (Core Logic)**

- Dynamic rate improvement based on LTV  
- Confidence scoring based on LTV  
- AVM-style top-up calculation  
- Clean separation of logic in `/calculations` directory  
- Context-based global state management  

---

## 🎨 **UI / UX Highlights**

- Clean, bank-grade UI  
- Mobile-first responsive layout  
- WhatsApp-friendly design  
- Card-based KPI visualization  
- Smooth two-stage user journey  

---

## 📂 **Project Structure**

```
src/
│
├── pages/
│   └── EmiOptimisationPage.jsx
│
├── components/
│   ├── ContextHeader.jsx
│   ├── LoanInputForm.jsx
│   ├── EmiResults.jsx
│   ├── PropertyValueModule.jsx
│   ├── LtvInsightPanel.jsx
│   └── RealityCheckBanner.jsx
│
├── context/
│   └── EmiOptimisationContext.jsx
│
├── calculations/
│   ├── emiCalculator.js
│   ├── ltvCalculator.js
│   ├── rateScenarios.js
│   ├── breakEvenCalculator.js
│   └── topUpCalculator.js
│
├── hooks/
│   └── useQueryParams.js
│
├── utils/
│   └── formatters.js
│
├── App.jsx
└── main.jsx
```

---

## ⚙️ **Tech Stack**

- **React.js (Vite)**  
- **React Context API**  
- **JavaScript Utility Modules**  
- **Bootstrap 5**  
- **React Router DOM**  

---

## 📦 **Installation & Setup**

```bash
# Clone the repository
git clone https://github.com/AdityaSigmavalue/EMISavings-LoanOptimisation.git

# Go to project folder
cd EMISavings-LoanOptimisation

# Install dependencies
npm install

# Start development server
npm run dev
```

---

## 🧪 **How It Works**

1. Enter EMI & loan details  
2. Click **Calculate Savings** → Stage 1 appears  
3. Click **Check Property Value**  
4. Enter property value  
5. Click **Check Final Savings** → Stage 2 appears  
6. Review financial insights:
   - LTV Zone  
   - Top-up Eligibility  
   - EMI Reduction  
   - Interest Saved  
   - Break-even  
   - Confidence Score  

---

## 🎥 **Demo Video**

Full working demo recorded and attached:  
🔗 https://drive.google.com/file/d/12gqd4C_Og6x8BnJxF1W8eVwERemKwnPc/view?usp=sharing

---

## 🙌 **Contributors**

- **Aditya Joshi** –  UI/UX Design & Frontend Development  
- **Avinash** – & Calculation Engine , Extreme support for logic and analysis

---

## 📩 **Feedback / Contact**

For improvements or queries, feel free to reach out.  
Happy to iterate further based on feedback.

