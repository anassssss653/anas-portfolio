import { useState } from "react";
import {
  LayoutDashboard, Receipt, Users, Wallet, TrendingUp, IndianRupee,
  Search, Plus, UserRound, CalendarCheck, CheckCircle2, LogOut
} from "lucide-react";

const demoBills = [
  { id: "INV-1001", name: "Aarav Sharma", service: "Hair Styling", amount: 1500, status: "Paid" },
  { id: "INV-1002", name: "Riya Kapoor", service: "Hair Colour", amount: 3500, status: "Paid" },
  { id: "INV-1003", name: "Kabir Khan", service: "Hair Cut", amount: 500, status: "Pending" },
  { id: "INV-1004", name: "Meera Singh", service: "Facial", amount: 2000, status: "Paid" },
];

const demoStaff = [
  { name: "Priya", role: "Senior Stylist", status: "Present", time: "10:05 AM" },
  { name: "Arjun", role: "Hair Stylist", status: "Present", time: "10:12 AM" },
  { name: "Neha", role: "Beauty Expert", status: "Present", time: "10:20 AM" },
  { name: "Rahul", role: "Assistant", status: "Absent", time: "—" },
];

const demoExpenses = [
  { name: "Electricity Bill", category: "Utilities", amount: 2500 },
  { name: "Hair Products", category: "Inventory", amount: 4200 },
  { name: "Maintenance", category: "Maintenance", amount: 1000 },
];

const reveal = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

const money = (value) =>
  "₹" + value.toLocaleString("en-IN");

function DemoDashboard() {
  const [tab, setTab] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [bills, setBills] = useState(demoBills);
  const [staff, setStaff] = useState(demoStaff);
  const [expenses, setExpenses] = useState(demoExpenses);
  const [customers, setCustomers] = useState([
    ...new Set(demoBills.map((bill) => bill.name)),
  ]);
  const [showBillForm, setShowBillForm] = useState(false);
  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showExpenseForm, setShowExpenseForm] = useState(false);
  const [billForm, setBillForm] = useState({
    name: "", service: "Hair Cut", amount: "", status: "Paid",
  });
  const [customerName, setCustomerName] = useState("");
  const [expenseForm, setExpenseForm] = useState({
    name: "", category: "Products & Inventory", amount: "",
  });
  const [notice, setNotice] = useState("");

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Bills", icon: Receipt },
    { name: "Customers", icon: UserRound },
    { name: "Staff", icon: Users },
    { name: "Expenses", icon: Wallet },
  ];

  const money = (value) => "₹" + Number(value || 0).toLocaleString("en-IN");
  const paidRevenue = bills
    .filter((bill) => bill.status === "Paid")
    .reduce((sum, bill) => sum + Number(bill.amount), 0);
  const pendingPayments = bills
    .filter((bill) => bill.status === "Pending")
    .reduce((sum, bill) => sum + Number(bill.amount), 0);
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount), 0
  );
  const netProfit = paidRevenue - totalExpenses;
  const presentStaff = staff.filter((person) => person.status === "Present").length;

  const filteredBills = bills.filter((bill) =>
    `${bill.name} ${bill.id} ${bill.service}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const demoCard = {
    background: "#fff",
    color: "#173c2b",
    padding: "20px",
    borderRadius: "15px",
    minWidth: 0,
  };

  const heading = {
    fontSize: "13px",
    color: "#748078",
    marginBottom: "12px",
  };

  const buttonStyle = (active) => ({
    display: "flex",
    alignItems: "center",
    gap: "10px",
    width: "100%",
    padding: "13px",
    border: "none",
    borderRadius: "9px",
    background: active ? "#e8d6a5" : "transparent",
    color: active ? "#173c2b" : "#d1ddd5",
    fontWeight: 700,
    cursor: "pointer",
    textAlign: "left",
    fontSize: "13px",
    marginBottom: "4px",
  });

  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "12px",
    textAlign: "left",
  };

  const cellStyle = {
    padding: "14px 10px",
    borderBottom: "1px solid #e9eee9",
    color: "#43534a",
    whiteSpace: "nowrap",
  };

  const inputStyle = {
    width: "100%",
    minWidth: 0,
    boxSizing: "border-box",
    border: "1px solid #dce4dc",
    borderRadius: "8px",
    padding: "11px 12px",
    background: "#fff",
    color: "#173c2b",
    fontSize: "12px",
    outlineColor: "#367c52",
  };

  const primaryButton = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "7px",
    border: "none",
    borderRadius: "8px",
    padding: "11px 14px",
    background: "#164a32",
    color: "#fff",
    fontSize: "11px",
    fontWeight: 800,
    cursor: "pointer",
  };

  const secondaryButton = {
    ...primaryButton,
    background: "#e8f2e9",
    color: "#164a32",
  };

  const formGrid = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))",
    gap: "10px",
    marginTop: "15px",
    padding: "15px",
    background: "#f7f9f6",
    border: "1px solid #e5ebe4",
    borderRadius: "10px",
  };

  const showNotice = (message) => {
    setNotice(message);
    window.setTimeout(() => setNotice(""), 2600);
  };

  const createBill = (event) => {
    event.preventDefault();
    const amount = Number(billForm.amount);
    const name = billForm.name.trim();
    if (!name || !billForm.service || !Number.isFinite(amount) || amount <= 0) {
      showNotice("Please enter valid bill details.");
      return;
    }
    const nextNumber = 1001 + bills.length;
    const nextBill = {
      id: `INV-${nextNumber}`,
      name,
      service: billForm.service,
      amount,
      status: billForm.status,
    };
    setBills((current) => [nextBill, ...current]);
    setCustomers((current) =>
      current.some((customer) => customer.toLowerCase() === name.toLowerCase())
        ? current
        : [...current, name]
    );
    setBillForm({ name: "", service: "Hair Cut", amount: "", status: "Paid" });
    setShowBillForm(false);
    showNotice("Demo bill generated successfully!");
  };

  const addCustomer = (event) => {
    event.preventDefault();
    const name = customerName.trim();
    if (!name) return;
    if (customers.some((customer) => customer.toLowerCase() === name.toLowerCase())) {
      showNotice("This customer is already in the demo list.");
      return;
    }
    setCustomers((current) => [...current, name]);
    setCustomerName("");
    setShowCustomerForm(false);
    showNotice("Customer added to demo!");
  };

  const addExpense = (event) => {
    event.preventDefault();
    const amount = Number(expenseForm.amount);
    if (!expenseForm.name.trim() || !Number.isFinite(amount) || amount <= 0) {
      showNotice("Please enter a valid expense.");
      return;
    }
    setExpenses((current) => [
      { ...expenseForm, name: expenseForm.name.trim(), amount },
      ...current,
    ]);
    setExpenseForm({ name: "", category: "Products & Inventory", amount: "" });
    setShowExpenseForm(false);
    showNotice("Demo expense added!");
  };

  const toggleAttendance = (staffName) => {
    setStaff((current) =>
      current.map((person) => {
        if (person.name !== staffName) return person;
        if (person.status === "Present") {
          return { ...person, status: "Absent", time: "Checked out" };
        }
        return {
          ...person,
          status: "Present",
          time: new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
      })
    );
    showNotice(`${staffName}'s attendance updated in demo.`);
  };

  return (
    <div style={{
      background: "#f2f5f0",
      borderRadius: "14px",
      overflow: "hidden",
      color: "#173c2b",
      minHeight: "500px",
      display: "grid",
      gridTemplateColumns: "190px minmax(0,1fr)",
    }}>
      <aside style={{
        background: "#103524",
        color: "#fff",
        padding: "22px 12px",
      }}>
        <div style={{
          fontSize: "19px",
          fontWeight: 900,
          letterSpacing: "3px",
          padding: "5px 8px",
        }}>
          ✂ STUDIO7
        </div>
        <div style={{
          fontSize: "9px",
          letterSpacing: "2px",
          color: "#a8c4b0",
          margin: "5px 8px 30px",
        }}>
          DEMO WORKSPACE
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.name}
              onClick={() => {
                setTab(item.name);
                setSearch("");
                setShowBillForm(false);
                setShowCustomerForm(false);
                setShowExpenseForm(false);
              }}
              style={buttonStyle(tab === item.name)}
            >
              <Icon size={17} />
              {item.name}
            </button>
          );
        })}

        <div style={{
          marginTop: "35px",
          padding: "12px 8px",
          borderTop: "1px solid #315541",
          fontSize: "10px",
          lineHeight: 1.8,
          color: "#a8c4b0",
        }}>
          <span style={{ color: "#8ee5a9" }}>●</span> DEMO BRANCH
          <br />
          Sample data only
        </div>
      </aside>

      <div style={{ minWidth: 0, padding: "22px" }}>
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          flexWrap: "wrap",
          marginBottom: "25px",
        }}>
          <div>
            <div style={{
              fontSize: "9px",
              letterSpacing: "2px",
              color: "#819087",
            }}>
              STUDIO7 / DEMO
            </div>
            <h2 style={{ fontSize: "23px", marginTop: "5px" }}>{tab}</h2>
          </div>
          <span style={{
            background: "#dcece0",
            color: "#21643e",
            borderRadius: "20px",
            padding: "9px 13px",
            fontSize: "10px",
            fontWeight: 800,
          }}>
            DEMO MODE
          </span>
        </div>

        {notice && (
          <div role="status" style={{
            padding: "11px 14px",
            borderRadius: "8px",
            background: "#e1f1e5",
            color: "#21643e",
            fontSize: "12px",
            fontWeight: 700,
            marginBottom: "15px",
          }}>
            <CheckCircle2 size={15} style={{ verticalAlign: "middle", marginRight: 7 }} />
            {notice}
          </div>
        )}

        {tab === "Dashboard" && (
          <>
            <div style={{
              background: "linear-gradient(110deg,#164a32,#357b50)",
              borderRadius: "13px",
              padding: "23px",
              color: "white",
              marginBottom: "18px",
            }}>
              <h3 style={{ fontSize: "20px" }}>Welcome to Studio7 Demo 👋</h3>
              <p style={{ fontSize: "12px", marginTop: "8px", opacity: .85 }}>
                Live figures update when you create bills or add expenses.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
              gap: "12px",
            }}>
              {[
                ["Paid Revenue", money(paidRevenue), IndianRupee],
                ["Bills Generated", String(bills.length), Receipt],
                ["Customers", String(customers.length), Users],
                ["Pending Payments", money(pendingPayments), TrendingUp],
                ["Total Expenses", money(totalExpenses), Wallet],
                ["Net Profit", money(netProfit), TrendingUp],
              ].map(([label, value, Icon]) => (
                <div key={label} style={demoCard}>
                  <Icon size={20} color="#367c52" />
                  <p style={{ ...heading, marginTop: "15px" }}>{label}</p>
                  <strong style={{ fontSize: "23px" }}>{value}</strong>
                </div>
              ))}
            </div>

            <div style={{
              ...demoCard,
              marginTop: "15px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
              gap: "12px",
            }}>
              <div>
                <strong>Staff on duty</strong>
                <p style={{ fontSize: "22px", fontWeight: 800, marginTop: "8px" }}>
                  {presentStaff} / {staff.length}
                </p>
              </div>
              <div>
                <strong>Quick actions</strong>
                <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginTop: "10px" }}>
                  <button style={primaryButton} onClick={() => setTab("Bills")}>
                    <Plus size={14} /> New Bill
                  </button>
                  <button style={secondaryButton} onClick={() => setTab("Expenses")}>
                    <Wallet size={14} /> Add Expense
                  </button>
                </div>
              </div>
            </div>
          </>
        )}

        {tab === "Bills" && (
          <div style={{ ...demoCard, overflow: "hidden" }}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "18px",
            }}>
              <strong>Invoice History</strong>
              <button style={primaryButton} onClick={() => setShowBillForm((value) => !value)}>
                <Plus size={15} /> Generate Bill
              </button>
            </div>

            {showBillForm && (
              <form onSubmit={createBill} style={formGrid}>
                <input
                  style={inputStyle}
                  placeholder="Customer name"
                  value={billForm.name}
                  onChange={(e) => setBillForm({ ...billForm, name: e.target.value })}
                  required
                />
                <select
                  style={inputStyle}
                  value={billForm.service}
                  onChange={(e) => setBillForm({ ...billForm, service: e.target.value })}
                >
                  {["Hair Cut", "Hair Styling", "Hair Colour", "Facial", "Manicure", "Pedicure", "Makeup"].map((service) => (
                    <option key={service}>{service}</option>
                  ))}
                </select>
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  placeholder="Amount (₹)"
                  value={billForm.amount}
                  onChange={(e) => setBillForm({ ...billForm, amount: e.target.value })}
                  required
                />
                <select
                  style={inputStyle}
                  value={billForm.status}
                  onChange={(e) => setBillForm({ ...billForm, status: e.target.value })}
                >
                  <option>Paid</option>
                  <option>Pending</option>
                </select>
                <button type="submit" style={primaryButton}>Save Demo Bill</button>
                <button type="button" style={secondaryButton} onClick={() => setShowBillForm(false)}>Cancel</button>
              </form>
            )}

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "1px solid #dce4dc",
              padding: "10px",
              borderRadius: "8px",
              margin: "15px 0",
            }}>
              <Search size={16} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer, service or invoice..."
                style={{
                  border: "none",
                  outline: "none",
                  width: "100%",
                  background: "transparent",
                  color: "#173c2b",
                  fontSize: "12px",
                }}
              />
            </div>

            <div style={{ overflowX: "auto" }}>
              <table style={tableStyle}>
                <thead>
                  <tr>
                    {["Invoice", "Customer", "Service", "Amount", "Status"].map((x) => (
                      <th key={x} style={{ ...cellStyle, color: "#173c2b" }}>{x}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredBills.map((bill) => (
                    <tr key={bill.id}>
                      <td style={cellStyle}>{bill.id}</td>
                      <td style={cellStyle}>{bill.name}</td>
                      <td style={cellStyle}>{bill.service}</td>
                      <td style={cellStyle}>{money(bill.amount)}</td>
                      <td style={cellStyle}>
                        <span style={{
                          color: bill.status === "Paid" ? "#23844a" : "#b87824",
                          fontWeight: 700,
                        }}>
                          {bill.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredBills.length === 0 && (
                <p style={{ padding: "20px", fontSize: "12px" }}>No matching invoices.</p>
              )}
            </div>
          </div>
        )}

        {tab === "Customers" && (
          <div style={demoCard}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
            }}>
              <div>
                <h3>Customer Directory</h3>
                <p style={{ ...heading, marginTop: "6px" }}>
                  {customers.length} fictional customers in this demo
                </p>
              </div>
              <button style={primaryButton} onClick={() => setShowCustomerForm((value) => !value)}>
                <Plus size={15} /> Add Customer
              </button>
            </div>

            {showCustomerForm && (
              <form onSubmit={addCustomer} style={formGrid}>
                <input
                  style={inputStyle}
                  placeholder="Enter customer name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  required
                />
                <button type="submit" style={primaryButton}>Save Customer</button>
                <button type="button" style={secondaryButton} onClick={() => setShowCustomerForm(false)}>Cancel</button>
              </form>
            )}

            <div style={{ marginTop: "12px" }}>
              {customers.map((customer, index) => (
                <div key={`${customer}-${index}`} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  padding: "13px 0",
                  borderBottom: "1px solid #e9eee9",
                }}>
                  <div style={{
                    width: "34px",
                    height: "34px",
                    borderRadius: "50%",
                    background: "#e8f2e9",
                    display: "grid",
                    placeItems: "center",
                    fontWeight: 800,
                    color: "#21643e",
                  }}>
                    {customer.charAt(0).toUpperCase()}
                  </div>
                  <strong style={{ fontSize: "13px" }}>{customer}</strong>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "Staff" && (
          <div style={demoCard}>
            <h3 style={{ marginBottom: "5px" }}>Staff Attendance</h3>
            <p style={heading}>Use the buttons to simulate check-in and check-out.</p>
            {staff.map((person) => (
              <div key={person.name} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
                padding: "15px 0",
                borderBottom: "1px solid #e9eee9",
              }}>
                <div>
                  <strong style={{ fontSize: "14px" }}>{person.name}</strong>
                  <p style={{ fontSize: "11px", color: "#748078", marginTop: "4px" }}>
                    {person.role}
                  </p>
                </div>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                }}>
                  <div style={{ textAlign: "right" }}>
                    <strong style={{
                      color: person.status === "Present" ? "#23844a" : "#b87824",
                      fontSize: "12px",
                    }}>
                      {person.status}
                    </strong>
                    <p style={{ fontSize: "11px", color: "#748078", marginTop: "4px" }}>
                      {person.time}
                    </p>
                  </div>
                  <button
                    style={person.status === "Present" ? secondaryButton : primaryButton}
                    onClick={() => toggleAttendance(person.name)}
                  >
                    {person.status === "Present" ? <><LogOut size={14} /> Check-out</> : <><CalendarCheck size={14} /> Check-in</>}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "Expenses" && (
          <div style={demoCard}>
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "18px",
            }}>
              <h3>Expense Management</h3>
              <button style={primaryButton} onClick={() => setShowExpenseForm((value) => !value)}>
                <Plus size={15} /> Add Expense
              </button>
            </div>
            <div style={{
              background: "#e8f2e9",
              padding: "18px",
              borderRadius: "10px",
              marginBottom: "15px",
            }}>
              <p style={heading}>Total Demo Expenses</p>
              <strong style={{ fontSize: "28px" }}>{money(totalExpenses)}</strong>
            </div>

            {showExpenseForm && (
              <form onSubmit={addExpense} style={formGrid}>
                <input
                  style={inputStyle}
                  placeholder="Expense name"
                  value={expenseForm.name}
                  onChange={(e) => setExpenseForm({ ...expenseForm, name: e.target.value })}
                  required
                />
                <select
                  style={inputStyle}
                  value={expenseForm.category}
                  onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })}
                >
                  {["Rent", "Electricity", "Staff Salary", "Products & Inventory", "Maintenance", "Marketing", "Water Bill", "Other"].map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
                <input
                  style={inputStyle}
                  type="number"
                  min="1"
                  placeholder="Amount (₹)"
                  value={expenseForm.amount}
                  onChange={(e) => setExpenseForm({ ...expenseForm, amount: e.target.value })}
                  required
                />
                <button type="submit" style={primaryButton}>Save Expense</button>
                <button type="button" style={secondaryButton} onClick={() => setShowExpenseForm(false)}>Cancel</button>
              </form>
            )}

            {expenses.map((expense, index) => (
              <div key={`${expense.name}-${index}`} style={{
                display: "flex",
                justifyContent: "space-between",
                gap: "10px",
                padding: "16px 0",
                borderBottom: "1px solid #e9eee9",
              }}>
                <div>
                  <strong style={{ fontSize: "13px" }}>{expense.name}</strong>
                  <p style={{ fontSize: "11px", color: "#748078", marginTop: "4px" }}>
                    {expense.category}
                  </p>
                </div>
                <strong>{money(expense.amount)}</strong>
              </div>
            ))}
          </div>
        )}

        <p style={{
          fontSize: "10px",
          color: "#89958c",
          marginTop: "22px",
          textAlign: "center",
        }}>
          DEMONSTRATION ONLY · ALL DATA IS FICTIONAL · CHANGES RESET ON REFRESH
        </p>
      </div>
    </div>
  );
}


