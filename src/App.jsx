
import { Fragment, useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useMotionValue } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Mail, Code2, Sparkles,
  Terminal, X, LayoutDashboard, Receipt, Users,
  Wallet, TrendingUp, IndianRupee, Search, Plus,
  UserRound, CalendarCheck, CheckCircle2, LogOut
} from "lucide-react";

const skills = [
  ["01", "HTML & CSS", "Frontend"],
  ["02", "JAVASCRIPT", "Programming"],
  ["03", "REACT JS", "Frontend"],
  ["04", "NODE JS", "Backend"],
  ["05", "EXPRESS JS", "Backend"],
  ["06", "MONGODB", "Database"],
];

const projects = [
  {
    number: "01",
    name: "STUDIO7",
    category: "FULL STACK DEVELOPMENT",
    description:
      "A complete salon billing and management system featuring invoice generation, staff attendance, customer management, expense tracking and business analytics.",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: "/images/studio7-dashboard.webp.png",
    gallery: [
      { src: "/images/studio7-dashboard.webp.png", label: "Dashboard" },
      { src: "/images/studio7-billing.webp.png", label: "Billing System" },
      { src: "/images/studio7-attendance.webp.png", label: "Staff Attendance" },
    ],
  },
  {
    number: "02",
    name: "USED CARS MARKETPLACE",
    category: "MERN STACK DEVELOPMENT",
    description:
      "A used car marketplace with customer-facing pages, an administration panel and backend APIs.",
    stack: ["MongoDB", "Express", "React", "Node"],
    image: "/images/automart-home.webp",
    gallery: [
      { src: "/images/automart-home.webp", label: "Homepage" },
      { src: "/images/automart-cars.webp", label: "Featured Cars" },
      { src: "/images/automart-about.webp", label: "About Page" },
      { src: "/images/automart-features.webp", label: "Why AutoMart" },
    ],
  },
];const demoBills = [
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

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="scroll-progress"
      style={{ scaleX, transformOrigin: "0% 50%" }}
      aria-hidden="true"
    />
  );
}

function CursorFollower() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const move = (event) => {
      if (event.pointerType === "touch") return;
      x.set(event.clientX);
      y.set(event.clientY);
    };
    const over = (event) => {
      setActive(Boolean(event.target.closest("a, button, .project-item, .project-visual")));
    };
    const leave = () => setActive(false);

    window.addEventListener("pointermove", move);
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerleave", leave);
    };
  }, [x, y]);

  return (
    <motion.div className={`cursor-follower${active ? " is-active" : ""}`} style={{ x, y }} aria-hidden="true">
      <span className="cursor-follower__inner" />
    </motion.div>
  );
}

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


const demoCars = [
  { id: 1, name: "Hyundai Creta", year: 2022, fuel: "Petrol", transmission: "Automatic", km: "28,000 km", price: 1250000, brand: "Hyundai", tag: "POPULAR" },
  { id: 2, name: "Honda City", year: 2021, fuel: "Petrol", transmission: "Manual", km: "34,500 km", price: 890000, brand: "Honda", tag: "GREAT VALUE" },
  { id: 3, name: "Maruti Baleno", year: 2023, fuel: "Petrol", transmission: "Manual", km: "16,000 km", price: 720000, brand: "Maruti", tag: "LOW RUNNING" },
  { id: 4, name: "Toyota Innova Crysta", year: 2020, fuel: "Diesel", transmission: "Manual", km: "52,000 km", price: 1480000, brand: "Toyota", tag: "FAMILY PICK" },
  { id: 5, name: "Kia Seltos", year: 2022, fuel: "Diesel", transmission: "Automatic", km: "31,000 km", price: 1375000, brand: "Kia", tag: "FEATURED" },
  { id: 6, name: "Tata Nexon", year: 2021, fuel: "Petrol", transmission: "Manual", km: "39,000 km", price: 785000, brand: "Tata", tag: "CERTIFIED" },
];

function AutoMartDemo() {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [sort, setSort] = useState("featured");
  const [selectedCar, setSelectedCar] = useState(null);
  const [saved, setSaved] = useState([]);

  const formatPrice = (amount) => "₹" + amount.toLocaleString("en-IN");
  let visibleCars = demoCars.filter((car) => {
    const matchesSearch = `${car.name} ${car.brand} ${car.fuel}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (brand === "All" || car.brand === brand);
  });
  if (sort === "low") visibleCars = [...visibleCars].sort((a, b) => a.price - b.price);
  if (sort === "high") visibleCars = [...visibleCars].sort((a, b) => b.price - a.price);
  if (sort === "new") visibleCars = [...visibleCars].sort((a, b) => b.year - a.year);

  const fieldStyle = {
    width: "100%", boxSizing: "border-box", padding: "12px 13px",
    border: "1px solid #dbe1eb", borderRadius: "9px", background: "#fff",
    color: "#172033", fontSize: "13px", outlineColor: "#2563eb",
  };

  return (
    <div style={{ color: "#172033", background: "#f5f7fb", borderRadius: "12px", overflow: "hidden" }}>
      <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", padding: "17px 20px", color: "#fff", background: "#080d19" }}>
        <strong style={{ fontSize: "20px" }}>🚘 AutoMart</strong>
        <span style={{ color: "#a9bad7", fontSize: "11px", letterSpacing: "1.5px" }}>PRE-OWNED CARS · DEMO STORE</span>
      </header>
      <section style={{ padding: "clamp(20px,4vw,34px)", color: "#fff", background: "linear-gradient(110deg,#07101f,#142b4d 65%,#0c1423)" }}>
        <div style={{ color: "#69a8ff", fontSize: "10px", letterSpacing: "3px", fontWeight: 800 }}>DRIVE YOUR NEXT CHAPTER</div>
        <h2 style={{ margin: "12px 0 8px", fontSize: "clamp(25px,4vw,40px)", lineHeight: 1.08 }}>Find a car that feels like <span style={{ color: "#3985ff" }}>yours.</span></h2>
        <p style={{ margin: 0, color: "#c2ccdc", fontSize: "13px" }}>Explore sample listings, search by model and compare prices.</p>
        <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "22px" }}>
          {[["06","Sample listings"],["06","Brands & models"],["100%","Demo data"]].map(([value,label]) => <div key={label} style={{ minWidth: "105px", padding: "10px 13px", border: "1px solid #34435b", borderRadius: "9px", background: "#ffffff0b" }}><strong style={{ display: "block", fontSize: "20px" }}>{value}</strong><span style={{ color: "#aebbd0", fontSize: "10px" }}>{label}</span></div>)}
        </div>
      </section>
      <section style={{ padding: "20px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(155px,1fr))", gap: "10px", marginBottom: "18px" }}>
          <input aria-label="Search cars" placeholder="Search make or model..." value={search} onChange={(e) => setSearch(e.target.value)} style={fieldStyle} />
          <select aria-label="Filter by brand" value={brand} onChange={(e) => setBrand(e.target.value)} style={fieldStyle}>
            {["All","Hyundai","Honda","Maruti","Toyota","Kia","Tata"].map((item) => <option key={item}>{item}</option>)}
          </select>
          <select aria-label="Sort cars" value={sort} onChange={(e) => setSort(e.target.value)} style={fieldStyle}>
            <option value="featured">Sort: Featured</option><option value="low">Price: Low to high</option><option value="high">Price: High to low</option><option value="new">Newest year</option>
          </select>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
          <strong style={{ fontSize: "16px" }}>Available cars <span style={{ color: "#718096", fontWeight: 400 }}>({visibleCars.length})</span></strong>
          <span style={{ fontSize: "10px", color: "#718096" }}>SAMPLE INVENTORY</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,230px),1fr))", gap: "13px" }}>
          {visibleCars.map((car, index) => (
            <article key={car.id} style={{ overflow: "hidden", border: "1px solid #e1e6ef", borderRadius: "12px", background: "#fff" }}>
              <div style={{ height: "112px", display: "grid", placeItems: "center", position: "relative", color: "#dce8fa", background: ["linear-gradient(135deg,#172b48,#3d5f8d)","linear-gradient(135deg,#242c39,#68798d)","linear-gradient(135deg,#263c37,#66877c)"][index % 3] }}>
                <span style={{ fontSize: "52px", filter: "drop-shadow(0 8px 5px #0006)" }}>🚘</span>
                <span style={{ position: "absolute", left: "10px", top: "10px", padding: "5px 7px", borderRadius: "4px", background: "#ffffffeb", color: "#1d3558", fontSize: "9px", fontWeight: 800 }}>{car.tag}</span>
                <button onClick={() => setSaved((current) => current.includes(car.id) ? current.filter((id) => id !== car.id) : [...current, car.id])} aria-label="Save car" style={{ position: "absolute", right: "9px", top: "8px", border: 0, borderRadius: "50%", width: "29px", height: "29px", cursor: "pointer", background: "#ffffffeb", color: "#1d3558" }}>{saved.includes(car.id) ? "♥" : "♡"}</button>
              </div>
              <div style={{ padding: "13px" }}>
                <div style={{ color: "#718096", fontSize: "10px" }}>{car.year} · {car.km}</div>
                <h3 style={{ margin: "5px 0 8px", fontSize: "16px" }}>{car.name}</h3>
                <div style={{ color: "#68758a", fontSize: "11px" }}>{car.fuel} · {car.transmission}</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginTop: "13px" }}>
                  <strong style={{ fontSize: "17px" }}>{formatPrice(car.price)}</strong>
                  <button onClick={() => setSelectedCar(car)} style={{ padding: "8px 10px", border: 0, borderRadius: "7px", color: "#fff", background: "#1762db", fontSize: "10px", fontWeight: 700, cursor: "pointer" }}>View details</button>
                </div>
              </div>
            </article>
          ))}
        </div>
        {visibleCars.length === 0 && <p style={{ padding: "30px", textAlign: "center", color: "#718096" }}>No cars match your search. Try another model or brand.</p>}
        <p style={{ margin: "18px 0 2px", textAlign: "center", color: "#8792a3", fontSize: "10px" }}>DEMO ONLY · FICTIONAL VEHICLE LISTINGS · NO REAL BOOKINGS OR PAYMENTS</p>
      </section>
      {selectedCar && (
        <div onClick={() => setSelectedCar(null)} style={{ position: "fixed", inset: 0, zIndex: 1200, display: "grid", placeItems: "center", padding: "18px", background: "#050914b8" }}>
          <div onClick={(event) => event.stopPropagation()} style={{ width: "min(100%,420px)", padding: "22px", borderRadius: "14px", background: "#fff", color: "#172033" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <strong style={{ fontSize: "19px" }}>{selectedCar.name}</strong>
              <button onClick={() => setSelectedCar(null)} style={{ border: 0, background: "#edf1f7", borderRadius: "50%", width: "30px", height: "30px", cursor: "pointer" }}>✕</button>
            </div>
            <p style={{ color: "#1762db", fontSize: "22px", fontWeight: 800 }}>{formatPrice(selectedCar.price)}</p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", fontSize: "12px" }}>
              {[["Year",selectedCar.year],["Fuel",selectedCar.fuel],["Transmission",selectedCar.transmission],["Driven",selectedCar.km]].map(([label,value]) => <div key={label} style={{ padding: "11px", background: "#f3f6fa", borderRadius: "8px" }}><span style={{ display: "block", color: "#758197", fontSize: "10px" }}>{label}</span><strong>{value}</strong></div>)}
            </div>
            <p style={{ marginTop: "15px", color: "#718096", fontSize: "11px" }}>This is a sample listing for portfolio demonstration. No real seller or vehicle transaction is connected.</p>
          </div>
        </div>
      )}
    </div>
  );
}

function Magnetic({ children, className = "" }) {
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.35 });

  const handleMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    rawX.set((event.clientX - rect.left - rect.width / 2) * 0.38);
    rawY.set((event.clientY - rect.top - rect.height / 2) * 0.38);
  };

  const reset = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.div
      className={`magnetic-wrap ${className}`}
      style={{ x, y }}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

function App() {
  const [demoType, setDemoType] = useState(null);
  const [showIntro, setShowIntro] = useState(true);
  const [skillFilter, setSkillFilter] = useState("ALL");

  useEffect(() => {
    const introTimer = window.setTimeout(() => setShowIntro(false), 2100);
    return () => window.clearTimeout(introTimer);
  }, []);

  return (
    <main>
      <AnimatePresence>
        {showIntro && (
          <motion.div
            className="portfolio-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } }}
            aria-label="Welcome to Muhammad Anas portfolio"
          >
            <motion.div
              className="portfolio-intro__content"
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.2, 0.7, 0.2, 1] }}
            >
              <span className="portfolio-intro__eyebrow">INDEPENDENT DEVELOPER / INDIA</span>
              <div className="portfolio-intro__name">ANAS<span>.</span></div>
              <div className="portfolio-intro__rule"><motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.05, delay: 0.25, ease: "easeInOut" }} /></div>
              <span className="portfolio-intro__caption">DESIGN · DEVELOP · CREATE</span>
            </motion.div>
            <span className="portfolio-intro__index">PORTFOLIO — 2026</span>
          </motion.div>
        )}
      </AnimatePresence>
      <ScrollProgress />
      <CursorFollower />
      <style>{`
        @media (max-width: 760px) {
          .about-photo-wrap {
            width: min(82%, 330px) !important;
            margin: 24px auto 0 !important;
          }
        }
      `}</style>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand">
          MA<span>®</span>
        </a>
        <div className="nav-center">
          INDEPENDENT DEVELOPER / INDIA
        </div>
        <Magnetic>
          <a href="#contact" className="menu-link magnetic-target">
            LET'S TALK <ArrowUpRight size={16} />
          </a>
        </Magnetic>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="hero-3d-scene" aria-hidden="true">
          <span className="hero-orbit hero-orbit--one" />
          <span className="hero-orbit hero-orbit--two" />
          <span className="hero-orbit hero-orbit--three" />
          <span className="hero-orbit-dot" />
          <span className="hero-orbit-core" />
        </div>
        <div className="hero-top">
          <span>PORTFOLIO — MMXXVI</span>
          <span>CREATIVE / FULL STACK DEVELOPER</span>
        </div>

        <div className="title-wrap">
          <h1>PORTFOLIO</h1>
          <motion.span
            className="title-symbol skull-symbol"
            animate={{ rotate: [0, 12, -8, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            ☠
          </motion.span>
          <span className="title-small">THE CREATIVE ARCHIVE</span>
        </div>

        <div className="hero-content">
          <motion.div
            className="hero-intro"
            variants={reveal}
            initial="hidden"
            animate="visible"
          >
            <span className="eyebrow">
              <span className="status-dot" /> HELLO, I'M
            </span>

            <h2>
              MUHAMMAD
              <br />
              ANAS<span className="red-dot">.</span>
            </h2>

            <p>
              I turn ideas into digital experiences.
              Building creative things for the web,
              one line of code at a time.
            </p>

            <a href="#projects" className="discover">
              EXPLORE MY WORK <ArrowDown size={16} />
            </a>

            <div className="hero-mini-info">
              <span>BASED IN INDIA</span>
              <span>AVAILABLE FOR OPPORTUNITIES</span>
            </div>
          </motion.div>

          <motion.div
            className="portrait"
            initial={{ opacity: 0, y: 70, rotate: 4 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="portrait-number">01 / 04</span>
            <div className="portrait-backdrop" />
            <div className="portrait-frame">
              <img src="/images/anas.jpg" alt="Muhammad Anas" />
            </div>
            <span className="portrait-stamp">ANAS®</span>
            <span className="portrait-label">THE PERSON BEHIND THE CODE ↗</span>
            <span className="portrait-orbit-text">CREATIVE MIND · DEVELOPER</span>
            <span className="portrait-coordinate">28°36' N / 77°12' E</span>
            <span className="portrait-corner portrait-corner--tl" />
            <span className="portrait-corner portrait-corner--br" />
            <span className="portrait-side-tag">BUILD / BREAK / REPEAT</span>
          </motion.div>

          <div className="hero-side">
            <span>DESIGN</span>
            <motion.span
              className="side-star"
              animate={{ rotate: 360 }}
              transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            >
              ✳
            </motion.span>
            <span>DEVELOP<br />CREATE<br />REPEAT</span>
          </div>
        </div>

        <div className="hero-bottom">
          <span>SCROLL TO EXPLORE ↓</span>
          <span>EST. MMXXVI</span>
        </div>
      </section>

      {/* TICKER */}
      <div className="ticker">
        <div className="ticker-track">
          {Array.from({ length: 4 }).map((_, i) => (
            <span key={i}>
              DESIGN <b>✳</b> DEVELOP <b>✳</b> CREATE <b>✳</b> REPEAT <b>✳</b>
            </span>
          ))}
        </div>
      </div>

      {/* ABOUT */}
      <section className="about section" id="about">
        <div className="section-label">01 / THE INTRODUCTION</div>
        <div className="about-topline" aria-hidden="true">
          <span>BEHIND THE CODE</span>
          <span className="about-topline-line" />
          <span>EST. IN CURIOSITY <b>✳</b></span>
        </div>

        <div className="about-content">
          <motion.div
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <span className="eyebrow">A LITTLE ABOUT ME</span>
            <h2>
              CURIOUS
              <br />
              MIND.
              <br />
              CREATIVE
              <br />
              <span>SOUL.</span>
            </h2>
            <motion.div
              className="about-photo-wrap"
              initial={{ opacity: 0, y: 35, rotate: -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: -1.5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              whileHover={{ rotate: 0, y: -7, scale: 1.015 }}
              style={{
                position: "relative",
                width: "min(100%, 410px)",
                marginTop: "34px",
                aspectRatio: "4 / 5",
                background: "#171717",
                overflow: "visible",
                boxShadow: "16px 18px 0 #d52c22",
              }}
            >
              <div className="about-photo-orbit" aria-hidden="true"><span /><span /><span /></div>
              <div className="about-photo-crosshair" aria-hidden="true">+</div>
              <img
                src="/images/about-portrait.webp"
                alt="Muhammad Anas standing beside a street art mural"
                loading="lazy"
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "center 48%",
                  filter: "contrast(1.08) saturate(1.12)",
                }}
              />
              <div style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(180deg, rgba(0,0,0,.04) 35%, rgba(0,0,0,.76) 100%)",
                pointerEvents: "none",
              }} />
              <span style={{
                position: "absolute",
                top: "16px",
                left: "16px",
                padding: "8px 11px",
                background: "#d52c22",
                color: "#fff",
                fontSize: "9px",
                fontWeight: 900,
                letterSpacing: "2px",
                fontFamily: "monospace",
              }}>
                THE HUMAN SIDE
              </span>
              <span style={{
                position: "absolute",
                right: "-13px",
                top: "48%",
                transform: "rotate(90deg) translateX(50%)",
                transformOrigin: "right center",
                color: "#171717",
                background: "#eeeae0",
                padding: "8px 12px",
                fontSize: "9px",
                fontWeight: 900,
                letterSpacing: "2px",
                fontFamily: "monospace",
              }}>
                CREATIVE MIND / 2026
              </span>
              <div style={{
                position: "absolute",
                left: "20px",
                right: "20px",
                bottom: "20px",
                color: "#fff",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "end",
                gap: "10px",
              }}>
                <div>
                  <div style={{
                    fontSize: "10px",
                    letterSpacing: "3px",
                    fontFamily: "monospace",
                    opacity: .8,
                    marginBottom: "7px",
                  }}>
                    OUTSIDE THE SCREEN
                  </div>
                  <div style={{
                    fontSize: "clamp(25px, 4vw, 38px)",
                    lineHeight: .9,
                    fontWeight: 900,
                    letterSpacing: "-2px",
                  }}>
                    ANAS<span style={{ color: "#ff5145" }}>®</span>
                  </div>
                </div>
                <span style={{
                  fontSize: "11px",
                  fontFamily: "monospace",
                  border: "1px solid rgba(255,255,255,.6)",
                  borderRadius: "50%",
                  width: "38px",
                  height: "38px",
                  display: "grid",
                  placeItems: "center",
                  flex: "0 0 auto",
                }}>
                  02
                </span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="about-text"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <div className="about-kicker-row">
              <span className="about-kicker-index">01 — 03</span>
              <span className="about-kicker-rule" />
              <span className="about-kicker-text">THE PERSON BEHIND THE PIXELS</span>
            </div>
            <div className="about-icon"><Sparkles size={27} /></div>
            <p>
              I'm Muhammad Anas, a BCA student and aspiring
              Full Stack Developer passionate about creating
              meaningful digital experiences.
            </p>
            <p>
              I enjoy exploring new technologies, solving
              problems and transforming ideas into functional
              websites and applications.
            </p>
            <p>
              Currently learning, experimenting and building
              projects that help me grow as a developer.
            </p>
            <span className="signature">— ANAS.</span>

            <div className="about-principles" aria-label="My approach">
              <div><span>01</span><strong>THINK</strong><small>Start with curiosity</small></div>
              <div><span>02</span><strong>BUILD</strong><small>Turn ideas into products</small></div>
              <div><span>03</span><strong>IMPROVE</strong><small>Learn with every iteration</small></div>
            </div>

            <div className="about-details">
              <div>
                <span>EDUCATION</span>
                <strong>BACHELOR OF COMPUTER APPLICATIONS</strong>
              </div>
              <div>
                <span>FOCUS</span>
                <strong>FULL STACK DEVELOPMENT</strong>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="skills section" id="skills">
        <div className="section-label">02 / THE TOOLKIT</div>

        <div className="skills-heading">
          <div>
            <p className="skills-kicker">TOOLS OF THE TRADE</p>
            <h2>MY DIGITAL<br /><span>ARSENAL.</span></h2>
          </div>
          <div className="skills-heading-mark" aria-hidden="true">
            <Code2 size={62} strokeWidth={1} />
            <span>BUILD / BREAK / REPEAT</span>
          </div>
        </div>

        <div className="skills-controls" role="group" aria-label="Filter skills by category">
          {["ALL", "Frontend", "Programming", "Backend", "Database"].map((category) => (
            <button
              className={`skills-filter ${skillFilter === category ? "is-active" : ""}`}
              type="button"
              key={category}
              aria-pressed={skillFilter === category}
              onClick={() => setSkillFilter(category)}
            >
              {category === "ALL" ? "ALL SKILLS" : category.toUpperCase()}
            </button>
          ))}
          <span className="skills-filter-count">{skills.filter(([, , category]) => skillFilter === "ALL" || category === skillFilter).length.toString().padStart(2, "0")} / 06</span>
        </div>

        <div className="skills-showcase">
          {skills.filter(([, , category]) => skillFilter === "ALL" || category === skillFilter).map(([number, name, category], index) => {
            const marks = ["</>", "JS", "⚛", "NODE", "API", "DB"];
            const descriptions = [
              "Structuring clean, responsive interfaces.",
              "Bringing logic and interaction to the web.",
              "Building component-driven user experiences.",
              "Creating server-side applications and tools.",
              "Connecting routes, services and application logic.",
              "Storing and managing application data."
            ];
            return (
              <motion.article
                className="skill-card"
                key={number}
                initial={{ opacity: 0, y: 48, rotateX: -8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.09, ease: [0.2, 0.75, 0.25, 1] }}
                whileHover={{ y: -12, rotate: index % 2 === 0 ? -1 : 1 }}
              >
                <div className="skill-card-top">
                  <span>{number} / 06</span>
                  <ArrowUpRight size={20} />
                </div>
                <div className="skill-glyph" aria-hidden="true">
                  <span>{marks[index]}</span>
                  <i />
                </div>
                <div className="skill-card-copy">
                  <span className="skill-category">{category}</span>
                  <h3>{name}</h3>
                  <p>{descriptions[index]}</p>
                </div>
                <div className="skill-card-bottom">
                  <span>CORE STACK</span>
                  <span className="skill-card-dot" />
                </div>
              </motion.article>
            );
          })}
        </div>

        <div className="skills-note">
          <Terminal size={17} />
          ALWAYS LEARNING. ALWAYS BUILDING.
        </div>
      </section>

      {/* MY JOURNEY */}
      <section className="journey section" id="journey">
        <div className="section-label">03 / THE JOURNEY</div>

        <div className="journey-heading">
          <div>
            <p className="journey-kicker">NOT A STRAIGHT LINE. A CONSTANT BUILD.</p>
            <h2>LEARNING.<br /><span>BUILDING.</span><br />EVOLVING.</h2>
          </div>
          <p className="journey-intro">Every project starts with a question. Every challenge leaves me with something new to learn.</p>
        </div>

        <div className="journey-track">
          {[
            { number: "01", phase: "THE FOUNDATION", title: "BCA — Computer Applications", description: "Building my understanding of computer applications, programming fundamentals and how technology works." },
            { number: "02", phase: "FRONTEND EXPLORATION", title: "Bringing ideas to the browser", description: "Learning HTML, CSS and JavaScript, then exploring React to create responsive and interactive interfaces." },
            { number: "03", phase: "BACKEND DEVELOPMENT", title: "Going beyond the interface", description: "Exploring Node.js, Express and MongoDB to understand APIs, server-side logic and data-driven applications." },
            { number: "04", phase: "LEARNING BY BUILDING", title: "Turning concepts into projects", description: "Working on projects like Studio7 and AutoMart, learning to connect frontend, backend and database into complete applications." },
          ].map((item, index) => (
            <motion.article
              className="journey-item"
              key={item.number}
              initial={{ opacity: 0, y: 55 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7, delay: index * 0.12, ease: [0.2, 0.75, 0.25, 1] }}
            >
              <div className="journey-marker"><span>{item.number}</span></div>
              <div className="journey-copy">
                <span className="journey-phase">{item.phase}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <ArrowUpRight className="journey-arrow" size={24} />
            </motion.article>
          ))}
        </div>
        <div className="journey-footnote"><span className="journey-live-dot" /> CURRENTLY LEARNING. ALWAYS MOVING FORWARD.</div>
      </section>


      {/* BEHIND THE DEVELOPER */}
      <section className="behind section" id="behind">
        <div className="section-label">04 / BEHIND THE DEVELOPER</div>

        <div className="behind-heading">
          <div>
            <p className="behind-kicker">A REAL LOOK AT THE PROCESS</p>
            <h2>NO FANCY<br />SETUP. <span>JUST</span><br />CONSISTENCY.</h2>
          </div>
          <p className="behind-intro">
            Not every idea starts in a perfect workspace. Sometimes it starts
            with a laptop, a little time, and the willingness to keep learning.
          </p>
        </div>

        <div className="behind-gallery">
          <motion.figure
            className="behind-photo behind-photo--one"
            initial={{ opacity: 0, y: 65, rotate: -5 }}
            whileInView={{ opacity: 1, y: 0, rotate: -2 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.2, 0.75, 0.25, 1] }}
            whileHover={{ y: -10, rotate: 0, scale: 1.015 }}
          >
            <div className="behind-photo-frame behind-photo-frame--one">
              <img src="/images/behind-developer-01.jpg" alt="Laptop running Visual Studio Code beside a cup on my work table" loading="lazy" />
              <span className="behind-photo-index">FRAME / 01</span>
              <span className="behind-photo-sticker">CODE<br />& CHAI</span>
              <span className="behind-photo-cross" aria-hidden="true">+</span>
            </div>
            <figcaption>
              <span>01 — THE WORK IN PROGRESS</span>
              <strong>Building things, one line at a time.</strong>
            </figcaption>
          </motion.figure>

          <motion.figure
            className="behind-photo behind-photo--two"
            initial={{ opacity: 0, y: 75, rotate: 5 }}
            whileInView={{ opacity: 1, y: 0, rotate: 2 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: 0.16, ease: [0.2, 0.75, 0.25, 1] }}
            whileHover={{ y: -10, rotate: 0, scale: 1.015 }}
          >
            <div className="behind-photo-frame behind-photo-frame--two">
              <img src="/images/behind-developer-02.jpg" alt="My everyday laptop workspace at the salon" loading="lazy" />
              <span className="behind-photo-index">FRAME / 02</span>
              <span className="behind-photo-sticker behind-photo-sticker--two">WORK<br />IN REAL LIFE</span>
              <span className="behind-photo-cross" aria-hidden="true">✳</span>
            </div>
            <figcaption>
              <span>02 — MY EVERYDAY WORKSPACE</span>
              <strong>Ideas can grow anywhere.</strong>
            </figcaption>
          </motion.figure>
        </div>

        <div className="behind-footnote">
          <span className="behind-live-dot" />
          STARTED WITH WHAT I HAD. BUILDING WITH WHAT I LEARN.
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">
        <div className="section-label">05 / SELECTED WORK</div>

        <div className="projects-heading">
          <h2>IDEAS INTO<br /><span>REALITY.</span></h2>
          <p>
            A collection of things I've designed,
            developed and brought to life.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <Fragment key={project.number}>
            <motion.article
              className="project-item project-item--cinematic"
              initial={{ opacity: 0, y: 70, rotateX: 5 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: 0.75,
                delay: project.number === "01" ? 0 : 0.14,
                ease: [0.2, 0.75, 0.25, 1],
              }}
              whileHover={{ x: 7, scale: 1.006 }}
              style={{ transformPerspective: 1100, transformOrigin: "center bottom" }}
            >
              <span className="project-number">{project.number}</span>

              <motion.div
                className="project-visual project-visual--cinematic"
                whileHover={{ scale: 1.025, rotate: -0.6 }}
                transition={{ duration: 0.45, ease: "easeOut" }}
              >
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} project preview`}
                    loading="lazy"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                    }}
                  />
                ) : project.visualType === "salon" ? (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      minHeight: "220px",
                      boxSizing: "border-box",
                      padding: "clamp(18px, 4vw, 34px)",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      color: "#f7eee2",
                      background:
                        "radial-gradient(circle at 80% 20%, rgba(205,154,112,.35), transparent 35%), linear-gradient(135deg,#29201e,#60483c 58%,#171514)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", letterSpacing: "2px" }}>
                      <span>STUDIO / BEAUTY</span>
                      <span>EST. 2026</span>
                    </div>
                    <div style={{ position: "relative", zIndex: 1 }}>
                      <div style={{ fontSize: "clamp(28px, 5vw, 52px)", lineHeight: .95, fontWeight: 800, letterSpacing: "-2px" }}>
                        YOUR<br />BEAUTY.
                      </div>
                      <div style={{ marginTop: "12px", fontSize: "10px", letterSpacing: "3px", color: "#e3b994" }}>
                        YOUR STYLE · YOUR MOMENT
                      </div>
                    </div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid rgba(255,255,255,.35)", paddingTop: "12px", fontSize: "9px", letterSpacing: "2px" }}>
                      <span>EXPLORE SERVICES</span>
                      <span style={{ fontSize: "20px" }}>↗</span>
                    </div>
                    <div style={{ position: "absolute", width: "180px", height: "180px", border: "1px solid rgba(235,195,160,.25)", borderRadius: "50%", right: "-45px", top: "25%" }} />
                  </div>
                ) : (
                  <>
                    <span>{project.symbol}</span>
                    <div className="visual-cross">✳</div>
                  </>
                )}
              </motion.div>

              <div className="project-info">
                <span className="project-type">{project.category}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                  {project.stack.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                {project.gallery && (
                  <>
                    <div style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(3,minmax(0,1fr))",
                      gap: "8px",
                      marginTop: "22px",
                    }}>
                      {project.gallery.map((photo) => (
                        <div key={photo.src}>
                          <img
                            src={photo.src}
                            alt={photo.label}
                            loading="lazy"
                            style={{
                              width: "100%",
                              aspectRatio: "16/10",
                              objectFit: "cover",
                              objectPosition: "top",
                              border: "1px solid #55534d",
                              display: "block",
                            }}
                          />
                          <span style={{
                            display: "block",
                            fontSize: "9px",
                            marginTop: "7px",
                            color: "#aaa69b",
                            fontFamily: "monospace",
                          }}>
                            {photo.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => setDemoType(project.number === "01" ? "studio7" : "automart")}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "12px",
                        marginTop: "25px",
                        padding: "15px 20px",
                        border: "none",
                        background: "#d52c22",
                        color: "#fff",
                        fontSize: "11px",
                        fontFamily: "monospace",
                        cursor: "pointer",
                        letterSpacing: "1px",
                      }}
                    >
                      {project.number === "01" ? "VIEW STUDIO7 DEMO" : "VIEW AUTOMART DEMO"}
                      <ArrowUpRight size={17} />
                    </button>

                    <p style={{
                      fontSize: "10px",
                      color: "#aaa69b",
                      marginTop: "10px",
                    }}>
                      Private production system · Sample demo only
                    </p>
                  </>
                )}
              </div>

              <ArrowUpRight className="project-arrow" size={30} />
            </motion.article>
            {project.number === "01" && (
        <motion.section
          className="studio-case-study"
          variants={reveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          <div className="case-study-topline">
            <span>FEATURED CASE STUDY / 001</span>
            <span>REAL-WORLD BUSINESS SOFTWARE</span>
          </div>

          <div className="case-study-heading">
            <div>
              <span className="project-type">THE THINKING BEHIND THE BUILD</span>
              <h3>STUDIO7<span>.</span><br />FROM DAILY TASKS<br />TO ONE WORKSPACE.</h3>
            </div>
            <p>
              A salon management and billing application designed around
              everyday operations — bringing billing, staff attendance,
              customer records and expense tracking into one place.
            </p>
          </div>

          <div className="case-study-grid">
            <article className="case-study-block case-study-problem">
              <span className="case-index">01 / THE CHALLENGE</span>
              <h4>THE PROBLEM</h4>
              <p>
                Salon operations involve several connected tasks: preparing
                customer bills, keeping track of staff attendance, finding
                customer details and monitoring routine expenses. Handling
                these activities separately can make daily tracking harder.
              </p>
            </article>

            <article className="case-study-block case-study-solution">
              <span className="case-index">02 / THE APPROACH</span>
              <h4>THE SOLUTION</h4>
              <p>
                I worked on a centralized digital workspace that brings the
                main workflows together, with an admin-facing interface and
                backend APIs connected to a MongoDB database.
              </p>
            </article>

            <article className="case-study-block case-study-features">
              <span className="case-index">03 / WHAT IT DOES</span>
              <h4>CORE FEATURES</h4>
              <ul>
                <li><span>01</span> Invoice generation and bill history</li>
                <li><span>02</span> Customer records and lookup</li>
                <li><span>03</span> Staff attendance check-in / check-out</li>
                <li><span>04</span> Expense entry and category tracking</li>
                <li><span>05</span> Dashboard summaries and reports</li>
              </ul>
            </article>

            <article className="case-study-block case-study-stack">
              <span className="case-index">04 / THE TOOLKIT</span>
              <h4>TECH STACK</h4>
              <div className="case-stack-list">
                {["React", "Node.js", "Express.js", "MongoDB", "REST APIs"].map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              <p className="case-stack-note">
                A MERN-based application with a React frontend, Express /
                Node backend and MongoDB for persistent data.
              </p>
            </article>
          </div>

          <div className="case-study-bottom">
            <div>
              <span className="case-index">05 / WHAT I LEARNED</span>
              <h4>BUILDING FOR REAL WORKFLOWS.</h4>
            </div>
            <p>
              This project gave me practical experience connecting frontend
              screens with backend APIs, managing structured data and
              thinking through how different parts of a business workflow
              depend on one another.
            </p>
          </div>

          <div className="case-study-cta">
            <span>TAKE A CLOSER LOOK AT THE DEMO</span>
            <button type="button" onClick={() => setDemoType("studio7")}>
              OPEN STUDIO7 DEMO <ArrowUpRight size={17} />
            </button>
          </div>
        </motion.section>
            )}
            </Fragment>
          ))}
        </div>


      </section>

      {/* DEMO MODAL */}
      <AnimatePresence>
        {demoType && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoType(null)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 1000,
              background: "rgba(0,0,0,.88)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "15px",
              overflowY: "auto",
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: .95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: .95 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                width: "100%",
                maxWidth: "1100px",
                maxHeight: "94vh",
                overflowY: "auto",
                background: "#f2f5f0",
                padding: "15px",
                borderRadius: "17px",
              }}
            >
              <div style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "12px",
                padding: "5px 5px 15px",
                color: "#173c2b",
              }}>
                <div>
                  <strong style={{ fontSize: "16px" }}>
                    {demoType === "studio7" ? "STUDIO7 / INTERACTIVE DEMO" : "AUTOMART / INTERACTIVE DEMO"}
                  </strong>
                  <p style={{ fontSize: "10px", marginTop: "4px" }}>
                    Sample environment · No real data
                  </p>
                </div>

                <button
                  onClick={() => setDemoType(null)}
                  aria-label="Close demo"
                  style={{
                    border: "none",
                    background: "#e2e9e2",
                    borderRadius: "50%",
                    width: "38px",
                    height: "38px",
                    cursor: "pointer",
                    display: "grid",
                    placeItems: "center",
                  }}
                >
                  <X size={21} />
                </button>
              </div>

              {demoType === "studio7" ? <DemoDashboard /> : <AutoMartDemo />}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTACT */}
      <motion.footer
        className="footer section footer--cinematic"
        id="contact"
        initial={{ opacity: 0, y: 70 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="footer-glow footer-glow--one" />
        <div className="footer-glow footer-glow--two" />
        <div className="footer-orbit" aria-hidden="true">A</div>

        <div className="footer-content">
          <div className="section-label">06 / THE NEXT CHAPTER</div>
          <span className="eyebrow">HAVE AN IDEA? <i className="availability-dot" /> OPEN TO OPPORTUNITIES</span>

          <motion.h2
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.12 }}
          >
            LET'S MAKE
            <br />
            SOMETHING
            <br />
            <span>GREAT.</span>
          </motion.h2>

          <p className="footer-description">
            Have a project, opportunity or just want to say hello?
            My inbox is always open. Let's build something meaningful.
          </p>

          <Magnetic>
            <a className="email-link magnetic-target" href="mailto:yourmail@example.com">
              LET'S TALK <ArrowUpRight size={20} />
            </a>
          </Magnetic>

          <div className="socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB <span>↗</span></a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN <span>↗</span></a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM <span>↗</span></a>
            <a href="mailto:yourmail@example.com"><Mail size={17} /> EMAIL</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>MUHAMMAD ANAS © 2026</span>
          <span>BUILT WITH CURIOSITY.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </motion.footer>
    </main>
  );
}

export default App;
