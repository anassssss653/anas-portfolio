import { useState } from "react";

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

