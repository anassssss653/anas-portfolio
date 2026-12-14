
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Mail, Code2, Sparkles,
  Terminal, X, LayoutDashboard, Receipt, Users,
  Wallet, Scissors, CalendarDays, TrendingUp,
  IndianRupee, Plus, Search, Bell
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
    name: "SALON WEBSITE",
    category: "WEB DEVELOPMENT",
    description:
      "A modern salon website designed to showcase services, introduce the brand and simplify customer bookings.",
    stack: ["React", "CSS", "JavaScript"],
    symbol: "07",
  },
  {
    number: "03",
    name: "USED CARS MARKETPLACE",
    category: "MERN STACK DEVELOPMENT",
    description:
      "A used car marketplace with customer-facing pages, an administration panel and backend APIs.",
    stack: ["MongoDB", "Express", "React", "Node"],
    symbol: "UC",
  },
];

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

  const navItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Bills", icon: Receipt },
    { name: "Staff", icon: Users },
    { name: "Expenses", icon: Wallet },
  ];

  const filteredBills = demoBills.filter((bill) =>
    `${bill.name} ${bill.id}`.toLowerCase().includes(search.toLowerCase())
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
      {/* SIDEBAR */}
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

      {/* MAIN CONTENT */}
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
            <h2 style={{ fontSize: "23px", marginTop: "5px" }}>
              {tab}
            </h2>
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

        {tab === "Dashboard" && (
          <>
            <div style={{
              background: "linear-gradient(110deg,#164a32,#357b50)",
              borderRadius: "13px",
              padding: "23px",
              color: "white",
              marginBottom: "18px",
            }}>
              <h3 style={{ fontSize: "20px" }}>
                Good afternoon, Admin 👋
              </h3>
              <p style={{ fontSize: "12px", marginTop: "8px", opacity: .8 }}>
                Here's a sample overview of your salon.
              </p>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
              gap: "12px",
            }}>
              {[
                ["Today's Revenue", "₹25,000", IndianRupee],
                ["Bills Generated", "18", Receipt],
                ["Customers Served", "16", Users],
                ["Pending Payments", "₹2,500", TrendingUp],
                ["Today's Expenses", "₹7,700", Wallet],
                ["Today's Net Profit", "₹17,300", TrendingUp],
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
            }}>
              <strong>Recent activity</strong>
              <p style={{ fontSize: "12px", color: "#748078", marginTop: "10px" }}>
                18 sample invoices generated today.
              </p>
              <p style={{ fontSize: "12px", color: "#748078", marginTop: "8px" }}>
                3 staff members checked in.
              </p>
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
              <span style={{ fontSize: "11px", color: "#748078" }}>
                Sample invoices
              </span>
            </div>

            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              border: "1px solid #dce4dc",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "15px",
            }}>
              <Search size={16} />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search customer or invoice..."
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
                <p style={{ padding: "20px", fontSize: "12px" }}>
                  No matching invoices.
                </p>
              )}
            </div>
          </div>
        )}

        {tab === "Staff" && (
          <div style={demoCard}>
            <h3 style={{ marginBottom: "18px" }}>Staff Attendance</h3>
            {demoStaff.map((staff) => (
              <div key={staff.name} style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "10px",
                flexWrap: "wrap",
                padding: "15px 0",
                borderBottom: "1px solid #e9eee9",
              }}>
                <div>
                  <strong style={{ fontSize: "14px" }}>{staff.name}</strong>
                  <p style={{ fontSize: "11px", color: "#748078", marginTop: "4px" }}>
                    {staff.role}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <strong style={{
                    color: staff.status === "Present" ? "#23844a" : "#b87824",
                    fontSize: "12px",
                  }}>
                    {staff.status}
                  </strong>
                  <p style={{ fontSize: "11px", color: "#748078", marginTop: "4px" }}>
                    {staff.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "Expenses" && (
          <div style={demoCard}>
            <h3 style={{ marginBottom: "18px" }}>Expense Management</h3>
            <div style={{
              background: "#e8f2e9",
              padding: "18px",
              borderRadius: "10px",
              marginBottom: "15px",
            }}>
              <p style={heading}>Total Sample Expenses</p>
              <strong style={{ fontSize: "28px" }}>₹7,700</strong>
            </div>
            {demoExpenses.map((expense) => (
              <div key={expense.name} style={{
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
          DEMONSTRATION ONLY · ALL DATA IS FICTIONAL
        </p>
      </div>
    </div>
  );
}

function App() {
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <main>
      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="brand">
          MA<span>®</span>
        </a>
        <div className="nav-center">
          INDEPENDENT DEVELOPER / INDIA
        </div>
        <a href="#contact" className="menu-link">
          LET'S TALK <ArrowUpRight size={16} />
        </a>
      </nav>

      {/* HERO */}
      <section className="hero" id="home">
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
          </motion.div>

          <motion.div
            className="about-text"
            variants={reveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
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
          <h2>MY DIGITAL<br /><span>ARSENAL.</span></h2>
          <Code2 size={65} strokeWidth={1} />
        </div>

        <div className="skills-list">
          {skills.map(([number, name, category]) => (
            <motion.div
              className="skill-item"
              key={number}
              whileHover={{ x: 10 }}
            >
              <span>{number}</span>
              <strong>{name}</strong>
              <span className="skill-category">{category}</span>
              <ArrowUpRight size={21} />
            </motion.div>
          ))}
        </div>

        <div className="skills-note">
          <Terminal size={17} />
          ALWAYS LEARNING. ALWAYS BUILDING.
        </div>
      </section>

      {/* PROJECTS */}
      <section className="projects section" id="projects">
        <div className="section-label">03 / SELECTED WORK</div>

        <div className="projects-heading">
          <h2>IDEAS INTO<br /><span>REALITY.</span></h2>
          <p>
            A collection of things I've designed,
            developed and brought to life.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <motion.article
              className="project-item"
              key={project.number}
              whileHover={{ x: 5 }}
            >
              <span className="project-number">{project.number}</span>

              <div className="project-visual">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={`${project.name} dashboard`}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
                    }}
                  />
                ) : (
                  <>
                    <span>{project.symbol}</span>
                    <div className="visual-cross">✳</div>
                  </>
                )}
              </div>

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
                      onClick={() => setDemoOpen(true)}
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
                      VIEW INTERACTIVE DEMO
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
          ))}
        </div>
      </section>

      {/* DEMO MODAL */}
      <AnimatePresence>
        {demoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDemoOpen(false)}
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
                    STUDIO7 / INTERACTIVE DEMO
                  </strong>
                  <p style={{ fontSize: "10px", marginTop: "4px" }}>
                    Sample environment · No real data
                  </p>
                </div>

                <button
                  onClick={() => setDemoOpen(false)}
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

              <DemoDashboard />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CONTACT */}
      <footer className="footer section" id="contact">
        <div className="section-label">04 / THE NEXT CHAPTER</div>

        <span className="eyebrow">HAVE AN IDEA?</span>

        <h2>
          LET'S MAKE
          <br />
          SOMETHING
          <br />
          <span>GREAT.</span>
        </h2>

        <p className="footer-description">
          Have a project, opportunity or just want to say hello?
          My inbox is always open.
        </p>

        <a className="email-link" href="mailto:yourmail@example.com">
          LET'S TALK <ArrowUpRight size={20} />
        </a>

        <div className="socials">
          <a href="https://github.com/" target="_blank" rel="noreferrer">GITHUB ↗</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LINKEDIN ↗</a>
          <a href="https://instagram.com/" target="_blank" rel="noreferrer">INSTAGRAM ↗</a>
          <a href="mailto:yourmail@example.com"><Mail size={19} /> EMAIL</a>
        </div>

        <div className="footer-bottom">
          <span>MUHAMMAD ANAS © 2026</span>
          <span>BUILT WITH CURIOSITY.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

export default App;
