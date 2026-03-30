"use client";

import { useState, useEffect, useMemo } from "react";
import html2canvas from "html2canvas";
import "./globals.css";

// Re-defining the styles object for a modern, clean UI
const styles = {
  
  container: {
    minHeight: "100vh",
    background: "#f0f2f5", // Light gray background
    fontFamily: "sans-serif",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  },
  authContainer: {
    backgroundColor: "#ffffff",
    padding: "40px",
    borderRadius: "12px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
    width: "100%",
    maxWidth: "400px",
    textAlign: "center",
  },
  title: {
    color: "#2c3e50", // Dark blue-gray
    fontSize: "28px",
    fontWeight: "600",
    marginBottom: "20px",
  },
  tabContainer: {
    display: "flex",
    marginBottom: "25px",
    borderRadius: "8px",
    overflow: "hidden",
    boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
  },
  tabButton: {
    flex: 1,
    padding: "15px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px",
    fontWeight: "500",
    transition: "background-color 0.3s, color 0.3s",
  },
  activeTab: {
    backgroundColor: "#3498db", // Blue
    color: "#ffffff",
  },
  inactiveTab: {
    backgroundColor: "#ecf0f1", // Lighter gray
    color: "#7f8c8d",
  },
  formGroup: {
    marginBottom: "20px",
    textAlign: "left",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #bdc3c7",
    fontSize: "16px",
    transition: "border-color 0.3s",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #bdc3c7",
    fontSize: "16px",
    transition: "border-color 0.3s",
    boxSizing: "border-box",
  },
  submitButton: {
    width: "100%",
    padding: "15px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#3498db",
    color: "white",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
    marginTop: "10px",
    transition: "background-color 0.3s",
  },
  dashboardContainer: {
    minHeight: "100vh",
    background: "#f0f2f5",
    padding: "20px",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "20px",
    padding: "20px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
  },
  headerTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#2c3e50",
    margin: "0",
  },
  welcomeText: {
    fontSize: "16px",
    color: "#7f8c8d",
    margin: "5px 0 0 0",
  },
  headerRight: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
  },
  dateInfo: {
    fontSize: "16px",
    color: "#2c3e50",
    fontWeight: "600",
  },
  logoutButton: {
    padding: "10px 15px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#e74c3c",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  actionButtonGroup: {
    display: "flex",
    gap: "12px",
    flexWrap: "wrap",
    alignItems: "center",
  },
  actionButton: {
    padding: "10px 18px",
    border: "none",
    borderRadius: "10px",
    fontWeight: "600",
    fontSize: "14px",
    lineHeight: 1.2,
    cursor: "pointer",
    color: "#fff",
    minWidth: "150px",
    textAlign: "center",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    transition: "transform 0.15s, box-shadow 0.3s, background-color 0.3s",
  },
  dateSelector: {
    marginBottom: "20px",
    padding: "15px",
    backgroundColor: "#ffffff",
    borderRadius: "12px",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
  },
  dateLabel: {
    fontSize: "16px",
    color: "#2c3e50",
    fontWeight: "500",
    marginRight: "10px",
  },
  dateInput: {
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #bdc3c7",
  },
  tableContainer: {
    overflowX: "auto",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
    backgroundColor: "#ffffff",
  },
  tableHeader: {
    padding: "15px",
    textAlign: "left",
    fontWeight: "700",
    color: "#ffffff",
    borderRight: "1px solid #3b4a6b", // for a cleaner look
  },
  tableHeaderFirst: {
    padding: "15px",
    textAlign: "left",
    fontWeight: "700",
    color: "#ffffff",
    borderRight: "1px solid #3b4a6b",
  },
  bookingCell: {
    padding: "5px",
    border: "1px solid #ecf0f1",
    cursor: "pointer",
    height: "50px", // fixed height for better alignment
  },
  productNameCell: {
    padding: "12px",
    backgroundColor: "#f9f9f9",
    fontWeight: "600",
    color: "#34495e",
    borderRight: "1px solid #ecf0f1",
  },
  vendorCell: {
    padding: "12px",
    backgroundColor: "#f9f9f9",
    color: "#7f8c8d",
    borderRight: "1px solid #ecf0f1",
  },
  overlay: {
    position: "fixed",
    top: "0",
    left: "0",
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(0,0,0,0.5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: "1000",
  },
  modal: {
    backgroundColor: "white",
    padding: "30px",
    borderRadius: "12px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    width: "90%",
    maxWidth: "500px",
    zIndex: "1001",
    position: "fixed",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  modalTitle: {
    fontSize: "22px",
    fontWeight: "600",
    color: "#2c3e50",
    marginBottom: "20px",
    textAlign: "center",
  },
  modalFormGroup: {
    marginBottom: "15px",
  },
  modalLabel: {
    display: "block",
    marginBottom: "5px",
    fontWeight: "500",
    color: "#34495e",
  },
  modalInput: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #bdc3c7",
    boxSizing: "border-box",
  },
  modalSelect: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "1px solid #bdc3c7",
    boxSizing: "border-box",
  },
  modalButtonGroup: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "10px",
    marginTop: "20px",
  },
  confirmButton: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#2ecc71",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
  cancelButton: {
    padding: "12px 20px",
    border: "1px solid #bdc3c7",
    borderRadius: "8px",
    backgroundColor: "transparent",
    color: "#7f8c8d",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s, color 0.3s",
  },
  deleteButton: {
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    backgroundColor: "#e74c3c",
    color: "white",
    fontWeight: "600",
    cursor: "pointer",
    transition: "background-color 0.3s",
  },
};

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [currentPage, setCurrentPage] = useState("login");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [products, setProducts] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [selectedTruck, setSelectedTruck] = useState(null);

  const [loginForm, setLoginForm] = useState({ username: "", password: "" });
  const [registerForm, setRegisterForm] = useState({
    username: "",
    password: "",
    department: "AC",
  });
  const [bookingForm, setBookingForm] = useState({
    productId: "",
    department: "AC",
    percentage: 50,
    bookingDate: new Date().toISOString().split("T")[0],
  });

  const [showProductModal, setShowProductModal] = useState(false);
  const [productForm, setProductForm] = useState({
    id: "",
    name: "",
    vendor: "",
    price: "",
    grade: "",
  });
  const [productAction, setProductAction] = useState("add"); // "add" | "edit"
  const [productSort, setProductSort] = useState("added"); // added | name | vendor
  
  // Dashboard Table filters
  const [mainTableSort, setMainTableSort] = useState("added"); // "added" | "name" | "vendor"
  const [hideEmptyProductsByDate, setHideEmptyProductsByDate] = useState({});
  const [loadingBookings, setLoadingBookings] = useState(false);
  // Locations (persistent via API)
  const [locations, setLocations] = useState([]); // [{id,name}]
  const [showLocationModal, setShowLocationModal] = useState(false);
  const [newLocation, setNewLocation] = useState("");
  const [loadingLocations, setLoadingLocations] = useState(false);
  const [locationError, setLocationError] = useState(null);
  // User management (adminscrap only)
  const [showUserModal, setShowUserModal] = useState(false);
  const [usersList, setUsersList] = useState([]); // {id,username,department}
  const [userLoading, setUserLoading] = useState(false);
  const [userError, setUserError] = useState(null);
  const [editUser, setEditUser] = useState(null); // user currently editing
  const [editPassword, setEditPassword] = useState("");
  const [editDepartment, setEditDepartment] = useState("");

  // Load locations from API
  const fetchLocations = async () => {
    try {
      setLoadingLocations(true);
      setLocationError(null);
      const token = localStorage.getItem("token");
      const res = await fetch("/api/locations", {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      const data = await res.json();
      if (res.ok) {
        setLocations(Array.isArray(data) ? data : []);
        // Adjust register form default if current value not in list
        if (
          Array.isArray(data) &&
          data.length > 0 &&
          !data.some((l) => l.name === registerForm.department)
        ) {
          setRegisterForm((prev) => ({ ...prev, department: data[0].name }));
        }
      } else {
        setLocationError(data.error || "โหลด location ไม่สำเร็จ");
      }
    } catch (err) {
      console.error("Fetch locations error", err);
      setLocationError("เกิดข้อผิดพลาด");
    } finally {
      setLoadingLocations(false);
    }
  };

  const handleAddLocation = async (e) => {
    e.preventDefault();
    if (!newLocation.trim()) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/locations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name: newLocation.trim() }),
      });
      const data = await res.json();
      if (res.ok) {
        setNewLocation("");
        fetchLocations();
      } else alert(data.error);
    } catch (err) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  const handleDeleteLocation = async (id, name) => {
    if (!confirm(`ลบ location "${name}" ?`)) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/locations", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (res.ok) {
        fetchLocations();
      } else alert(data.error);
    } catch (err) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  // User management functions
  const loadUsers = async () => {
    try {
      setUserLoading(true);
      setUserError(null);
      const token = localStorage.getItem("token");
      const res = await fetch("/api/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (res.ok) setUsersList(Array.isArray(data) ? data : []);
      else setUserError(data.error || "โหลดผู้ใช้ล้มเหลว");
    } catch (e) {
      setUserError("เกิดข้อผิดพลาด");
    } finally {
      setUserLoading(false);
    }
  };

  const openEditUser = (u) => {
    setEditUser(u);
    setEditPassword("");
    setEditDepartment(u.department);
  };

  const submitEditUser = async (e) => {
    e.preventDefault();
    if (!editUser) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id: editUser.id, password: editPassword || undefined, department: editDepartment })
      });
      const data = await res.json();
      if (res.ok) {
        await loadUsers();
        setEditUser(null);
        alert(data.message);
      } else alert(data.error);
    } catch (err) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  const deleteUser = async (u) => {
    if (!confirm(`ลบผู้ใช้ ${u.username}?`)) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/users", {
        method: "DELETE",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ id: u.id })
      });
      const data = await res.json();
      if (res.ok) {
        await loadUsers();
        alert(data.message);
      } else alert(data.error);
    } catch (err) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  // Function to open the product modal
  const openProductModal = (
    action,
    product = { id: "", name: "", vendor: "", price: "", grade: "" }
  ) => {
    setProductAction(action);
    setProductForm(product);
    setShowProductModal(true);
  };

  // Function to handle product submission
  const handleProductSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      let method = productAction === "edit" ? "PUT" : "POST";
      const res = await fetch("/api/products", {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productForm),
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        setShowProductModal(false);
        loadProducts();
      } else alert(data.error);
    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาด");
    }
  };

  // Function to handle product deletion
  const handleProductDelete = async (id) => {
    if (!confirm("ต้องการลบสินค้านี้หรือไม่?")) return;
    try {
      const token = localStorage.getItem("token");
      const res = await fetch("/api/products", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id }),
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        loadProducts();
      } else alert(data.error);
    } catch (error) {
      console.error(error);
      alert("เกิดข้อผิดพลาด");
    }
  };

  // Sorted products for management table (not affecting main schedule display)
  const sortedProducts = useMemo(() => {
    const list = [...products];
    if (productSort === 'name') {
      return list.sort((a,b)=> (a.name||'').localeCompare(b.name||'', 'th')); 
    }
    if (productSort === 'vendor') {
      return list.sort((a,b)=> {
        const v = (a.vendor||'').localeCompare(b.vendor||'', 'th');
        if (v !== 0) return v;
        return (a.name||'').localeCompare(b.name||'', 'th');
      });
    }
    // added => by id asc (older first)
    return list.sort((a,b)=> (a.id||0) - (b.id||0));
  }, [products, productSort]);

  // Filtered and sorted products for Dashboard Schedule table
  const filteredAndSortedMainProducts = useMemo(() => {
    let list = [...products];
    const isHiddenForDate = hideEmptyProductsByDate[selectedDate] || false;
    
    // 1. Filter empty bookings
    if (isHiddenForDate) {
      list = list.filter(p => {
        return bookings.some(b => b.product_id === p.id);
      });
    }

    // 2. Sort main table
    if (mainTableSort === 'name') {
      list.sort((a,b)=> (a.name||'').localeCompare(b.name||'', 'th')); 
    } else if (mainTableSort === 'vendor') {
      list.sort((a,b)=> {
        const v = (a.vendor||'').localeCompare(b.vendor||'', 'th');
        if (v !== 0) return v;
        return (a.name||'').localeCompare(b.name||'', 'th');
      });
    } else {
      // added (id asc)
      list.sort((a,b)=> (a.id||0) - (b.id||0));
    }
    
    return list;
  }, [products, mainTableSort, hideEmptyProductsByDate, selectedDate, bookings]);

  // Initial load (intentional single run)
  useEffect(() => {
    const token =
      typeof window !== "undefined" ? localStorage.getItem("token") : null;
    const userData =
      typeof window !== "undefined" ? localStorage.getItem("user") : null;

    if (token && userData) {
      setUser(JSON.parse(userData));
      setIsLoggedIn(true);
      setCurrentPage("dashboard");
      loadProducts();
      loadBookings();
  fetchLocations();
      
      // Load saved preferences
      const savedSort = localStorage.getItem("mainTableSort");
      if (savedSort) setMainTableSort(savedSort);
      
      const savedHideMap = localStorage.getItem("hideEmptyProductsMap");
      if (savedHideMap) {
        try {
          setHideEmptyProductsByDate(JSON.parse(savedHideMap));
        } catch (e) {
          console.error("Failed to parse hideEmptyProductsMap");
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (isLoggedIn) loadBookings();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedDate, isLoggedIn]);

  const loadProducts = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const response = await fetch("/api/products", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      setProducts(Array.isArray(data) ? data : data.products || []);
    } catch (error) {
      console.error("Error loading products:", error);
      setProducts([]);
    }
  };

  const loadBookings = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      setLoadingBookings(true);
      setBookings([]); // Clear old bookings immediately when switching dates

      const response = await fetch(`/api/bookings?date=${selectedDate}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      setBookings(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Error loading bookings:", error);
    } finally {
      setLoadingBookings(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginForm),
      });
      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        setUser(data.user);
        setIsLoggedIn(true);
        setCurrentPage("dashboard");
        loadProducts();
        loadBookings();
  fetchLocations();
        alert("เข้าสู่ระบบสำเร็จ");
      } else alert(data.error);
    } catch (error) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerForm),
      });
      const data = await response.json();

      if (response.ok) {
        alert("สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบ");
        setCurrentPage("login");
        setRegisterForm({ username: "", password: "", department: "AC" });
      } else alert(data.error);
    } catch (error) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  const getTruckBookings = (truckNumber) => {
    return bookings.filter((booking) => booking.truck_number === truckNumber);
  };

  const getTotalUsedPercentage = (truckNumber, productId) => {
    return bookings
      .filter(
        (b) => b.truck_number === truckNumber && b.product_id === productId
      )
      .reduce((total, b) => total + b.percentage, 0);
  };

  const getAvailablePercentage = (truckNumber, productId) => {
    return 100 - getTotalUsedPercentage(truckNumber, productId);
  };

  const openBookingForm = (truckNumber, product) => {
    const available = getAvailablePercentage(truckNumber, product.id);
    if (available <= 0) {
      alert("คันนี้เต็มแล้ว ไม่สามารถจองได้");
      return;
    }
    setSelectedTruck(truckNumber);
    setShowBookingForm(true);
    setBookingForm({
      productId: product.id,
      department: user.department,
      percentage: available >= 100 ? 100 : 50,
      bookingDate: selectedDate,
    });
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      const available = getAvailablePercentage(
        selectedTruck,
        bookingForm.productId
      );
      if (bookingForm.percentage > available) {
        alert(`เปอร์เซ็นต์จองเกินที่ว่าง! เหลือ ${available}%`);
        return;
      }

      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          ...bookingForm,
          truckNumber: selectedTruck,
        }),
      });
      const data = await response.json();

      if (response.ok) {
        alert("จองสำเร็จ");
        setShowBookingForm(false);
        loadBookings();
        setBookingForm({
          productId: "",
          department: user.department,
          percentage: 50,
          bookingDate: new Date().toISOString().split("T")[0],
        });
      } else alert(data.error);
    } catch (error) {
      alert("เกิดข้อผิดพลาด");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    setIsLoggedIn(false);
    setCurrentPage("login");
  };

  const handleSaveAsImage = () => {
    const element = document.getElementById("dashboard-content");
    html2canvas(element).then((canvas) => {
      const image = canvas.toDataURL("image/png");
      const link = document.createElement("a");
      link.href = image;
      link.download = "dashboard.png";
      link.click();
    });
  };

  if (!isLoggedIn) {
    return (
      <div style={styles.container}>
        <div style={styles.authContainer}>
          <h1 style={styles.title}>ระบบจองรถ</h1>
          <div style={styles.tabContainer}>
            <button
              style={{
                ...styles.tabButton,
                ...(currentPage === "login"
                  ? styles.activeTab
                  : styles.inactiveTab),
              }}
              onClick={() => setCurrentPage("login")}
            >
              เข้าสู่ระบบ
            </button>
            <button
              style={{
                ...styles.tabButton,
                ...(currentPage === "register"
                  ? styles.activeTab
                  : styles.inactiveTab),
              }}
              onClick={() => setCurrentPage("register")}
            >
              สมัครสมาชิก
            </button>
          </div>

          {currentPage === "login" && (
            <form onSubmit={handleLogin}>
              <div style={styles.formGroup}>
                <label style={{ display: "block", marginBottom: "5px" }}>
                  Username:
                </label>
                <input
                  type="text"
                  value={loginForm.username}
                  onChange={(e) =>
                    setLoginForm((prev) => ({
                      ...prev,
                      username: e.target.value,
                    }))
                  }
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={{ display: "block", marginBottom: "5px" }}>
                  Password:
                </label>
                <input
                  type="password"
                  value={loginForm.password}
                  onChange={(e) =>
                    setLoginForm((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  style={styles.input}
                  required
                />
              </div>
              <button type="submit" style={styles.submitButton}>
                เข้าสู่ระบบ
              </button>
            </form>
          )}

          {currentPage === "register" && (
            <form onSubmit={handleRegister}>
              <div style={styles.formGroup}>
                <label style={{ display: "block", marginBottom: "5px" }}>
                  Username:
                </label>
                <input
                  type="text"
                  value={registerForm.username}
                  onChange={(e) =>
                    setRegisterForm((prev) => ({
                      ...prev,
                      username: e.target.value,
                    }))
                  }
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={{ display: "block", marginBottom: "5px" }}>
                  Password:
                </label>
                <input
                  type="password"
                  value={registerForm.password}
                  onChange={(e) =>
                    setRegisterForm((prev) => ({
                      ...prev,
                      password: e.target.value,
                    }))
                  }
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={{ display: "block", marginBottom: "5px" }}>
                  Location:
                </label>
                {loadingLocations ? (
                  <div style={{ fontSize: "14px", color: "#7f8c8d" }}>
                    กำลังโหลด...
                  </div>
                ) : (
                  <select
                    value={registerForm.department}
                    onChange={(e) =>
                      setRegisterForm((prev) => ({
                        ...prev,
                        department: e.target.value,
                      }))
                    }
                    style={styles.select}
                  >
                    {locations.map((l) => (
                      <option key={l.id} value={l.name}>
                        {l.name}
                      </option>
                    ))}
                    {locations.length === 0 && (
                      <option value="">-- ไม่มีข้อมูล --</option>
                    )}
                  </select>
                )}
                {locationError && (
                  <div style={{ color: "#e74c3c", marginTop: "5px" }}>
                    {locationError}
                  </div>
                )}
              </div>
              <button type="submit" style={styles.submitButton}>
                สมัครสมาชิก
              </button>
            </form>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.dashboardContainer} id="dashboard-content">
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.headerTitle}>ระบบจองรถ - Dashboard</h1>
          <p style={styles.welcomeText}>
            ยินดีต้อนรับ, {user.username} ({user.department})
          </p>
        </div>
        <div style={styles.headerRight}>
          <div style={styles.dateInfo}>
            {new Date(selectedDate).toLocaleDateString("th-TH", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
          <button onClick={handleLogout} style={styles.logoutButton}>
            ออกจากระบบ
          </button>
        </div>
      </div>

      {/* Date Selector */}
      <div
        style={{
          ...styles.dateSelector,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "15px",
          flexWrap: "wrap",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <label htmlFor="date" style={styles.dateLabel}>
            เลือกวันที่:
          </label>
          <input
            type="date"
            id="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            style={styles.dateInput}
          />
          <select 
            value={mainTableSort} 
            onChange={e => {
              setMainTableSort(e.target.value);
              localStorage.setItem("mainTableSort", e.target.value);
            }}
            style={{ padding: '10px', borderRadius: '8px', border: '1px solid #bdc3c7', marginLeft: '10px' }}
          >
            <option value="added">เรียงจากที่เพิ่ม</option>
            <option value="name">เรียงจากชื่อประเภทสินค้า</option>
            <option value="vendor">เรียงจาก Vendor</option>
          </select>
          <button 
            onClick={() => {
              const currentVal = hideEmptyProductsByDate[selectedDate] || false;
              const newMap = { ...hideEmptyProductsByDate, [selectedDate]: !currentVal };
              setHideEmptyProductsByDate(newMap);
              localStorage.setItem("hideEmptyProductsMap", JSON.stringify(newMap));
            }}
            style={{ 
              padding: '10px 15px', 
              borderRadius: '8px', 
              border: 'none', 
              backgroundColor: hideEmptyProductsByDate[selectedDate] ? '#e74c3c' : '#bdc3c7', 
              color: hideEmptyProductsByDate[selectedDate] ? 'white' : '#2c3e50',
              cursor: 'pointer',
              fontWeight: '600',
              transition: 'background-color 0.3s'
            }}
          >
            {hideEmptyProductsByDate[selectedDate] ? '❌ ยกเลิกซ่อนสินค้าที่ไม่มีการจอง' : '👁️ ซ่อนสินค้าที่ไม่มีการจอง'}
          </button>
        </div>
        <div style={styles.actionButtonGroup}>
          <a
            href="/dashboard"
            style={{
              ...styles.actionButton,
              backgroundColor: "#3498db",
              textDecoration: "none",
            }}
          >
            เปิดหน้า /dashboard
          </a>
          {user.username === 'adminscrap' && (
            <button
              onClick={() => { fetchLocations(); setShowLocationModal(true); }}
              style={{
                ...styles.actionButton,
                backgroundColor: '#8e44ad',
              }}
            >แก้ไข Location</button>
          )}
          <button
            onClick={handleSaveAsImage}
            style={{
              ...styles.actionButton,
              backgroundColor: "#2ecc71",
            }}
          >บันทึกเป็นรูปภาพ</button>
          {user.username === 'adminscrap' && (
            <button
              onClick={() => { loadUsers(); setShowUserModal(true); }}
              style={{
                ...styles.actionButton,
                backgroundColor: '#1abc9c',
              }}
            >แก้ไข User</button>
          )}
        </div>
      </div>

      {/* Main Table */}
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th
                style={{
                  ...styles.tableHeaderFirst,
                  backgroundColor: "#2c3e50", // A dark shade for a professional look
                }}
                rowSpan={2}
              >
                ประเภทสินค้า
              </th>
              <th
                style={{ ...styles.tableHeader, backgroundColor: "#2c3e50" }}
                rowSpan={2}
              >
                Vendor
              </th>
              <th
                style={{ ...styles.tableHeader, textAlign: "center", backgroundColor: "#3498db" }}
                colSpan={4}
              >
                08:00 - 12:00
              </th>
              <th
                style={{ ...styles.tableHeader, textAlign: "center", backgroundColor: "#2ecc71" }}
                colSpan={4}
              >
                13:00 - 17:00
              </th>
              <th
                style={{ ...styles.tableHeader, textAlign: "center", backgroundColor: "#e74c3c" }}
                colSpan={4}
              >
                18:00 - 20:00
              </th>
            </tr>
            <tr>
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => (
                <th
                  key={num}
                  style={{
                    ...styles.tableHeader,
                    backgroundColor: "#34495e",
                  }}
                >
                  คันที่ {num}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filteredAndSortedMainProducts.map((product) => (
              <tr key={product.id}>
                <td style={styles.productNameCell}>{product.name}</td>
                <td style={styles.vendorCell}>{product.vendor}</td>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((truckNum) => {
                  const truckBookings = getTruckBookings(truckNum).filter(
                    (b) => b.product_id === product.id
                  );
                  return (
                    <td
                      key={truckNum}
                      style={styles.bookingCell}
                      onClick={() => openBookingForm(truckNum, product)}
                    >
                      <div style={{ display: "flex", height: "100%" }}>
                        {truckBookings.length === 0 && (
                          <div
                            style={{
                              margin: "auto",
                              color: "#ccc",
                              fontWeight: "bold",
                            }}
                          >
                            -
                          </div>
                        )}
                        {truckBookings.map((b) => (
                          <div
                            key={b.id}
                            style={{
                              backgroundColor:
                                b.department === "AC"
                                  ? "#e74c3c" // Red
                                  : b.department === "RF"
                                  ? "#f1c40f" // Yellow
                                  : "#3498db", // Blue
                              width: `${b.percentage}%`,
                              color: "white",
                              textAlign: "center",
                              fontSize: "12px",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              position: "relative",
                              cursor: "pointer",
                              padding: "0 5px",
                            }}
                          >
                            <span
                              style={{
                                whiteSpace: "nowrap",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                              }}
                            >
                              {b.department}
                            </span>
                            {(b.username === user.username || user.isAdmin) && (
                              <span
                                onClick={async (e) => {
                                  e.stopPropagation();
                                  if (
                                    confirm("ต้องการยกเลิก booking นี้หรือไม่?")
                                  ) {
                                    const token = localStorage.getItem("token");
                                    const res = await fetch(
                                      `/api/bookings/${b.id}`,
                                      {
                                        method: "DELETE",
                                        headers: {
                                          Authorization: `Bearer ${token}`,
                                        },
                                      }
                                    );
                                    const data = await res.json();
                                    if (res.ok) {
                                      alert("ลบ booking สำเร็จ");
                                      loadBookings();
                                    } else {
                                      alert(data.error);
                                    }
                                  }
                                }}
                                style={{
                                  position: "absolute",
                                  top: "2px",
                                  right: "2px",
                                  cursor: "pointer",
                                  fontWeight: "bold",
                                  fontSize: "12px",
                                  color: "white",
                                  textShadow: "1px 1px 2px rgba(0,0,0,0.5)",
                                }}
                              >
                                ❌
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {/* Product Management Section */}
      {user.isAdmin && (
        <div
          style={{
            marginTop: "20px",
            backgroundColor: "#ffffff",
            padding: "20px",
            borderRadius: "12px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          }}
        >
          <h2 style={{ marginBottom: "15px", color: "#2c3e50" }}>
            จัดการสินค้า
          </h2>

          {/* Add Product Button */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', marginBottom: '15px' }}>
            <button
              onClick={() => openProductModal("add")}
              style={{
                padding: "10px 15px",
                backgroundColor: "#2ecc71",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              ➕ เพิ่มสินค้า
            </button>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <label style={{ fontSize: 14, color: '#2c3e50', fontWeight: 600 }}>จัดเรียง:</label>
              <select
                value={productSort}
                onChange={(e)=> setProductSort(e.target.value)}
                style={{
                  padding: '8px 10px',
                  borderRadius: 8,
                  border: '1px solid #bdc3c7',
                  background: '#fff',
                  fontSize: 14,
                  cursor: 'pointer'
                }}
              >
                <option value="added">ลำดับที่เพิ่ม</option>
                <option value="name">ชื่อสินค้า (ก-ฮ)</option>
                <option value="vendor">Vendor</option>
              </select>
            </div>
          </div>

          {/* Product Table */}
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ backgroundColor: "#34495e", color: "white" }}>
                  <th style={styles.tableHeader}>ชื่อสินค้า</th>
                  <th style={styles.tableHeader}>Vendor</th>
                  <th style={styles.tableHeader}>Price</th>
                  <th style={styles.tableHeader}>Grade</th>
                  <th style={styles.tableHeader}>Action</th>
                </tr>
              </thead>
              <tbody>
                {sortedProducts.map((p) => (
                  <tr key={p.id} style={{ borderBottom: "1px solid #dfe6e9" }}>
                    <td style={{ padding: "12px" }}>{p.name}</td>
                    <td style={{ padding: "12px" }}>{p.vendor}</td>
                    <td style={{ padding: "12px" }}>{p.price}</td>
                    <td style={{ padding: "12px" }}>{p.grade}</td>
                    <td
                      style={{ padding: "12px", display: "flex", gap: "10px" }}
                    >
                      <button
                        onClick={() => openProductModal("edit", p)}
                        style={{
                          padding: "8px 12px",
                          backgroundColor: "#3498db",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                          fontWeight: "500",
                        }}
                      >
                        ✏️ แก้ไข
                      </button>
                      <button
                        onClick={() => handleProductDelete(p.id)}
                        style={{
                          padding: "8px 12px",
                          backgroundColor: "#e74c3c",
                          color: "white",
                          border: "none",
                          borderRadius: "5px",
                          cursor: "pointer",
                          fontWeight: "500",
                        }}
                      >
                        🗑️ ลบ
                      </button>
                    </td>
                  </tr>
                ))}
                {sortedProducts.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        textAlign: "center",
                        padding: "20px",
                        color: "#7f8c8d",
                      }}
                    >
                      ไม่มีสินค้า
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Product Modal */}
      {showProductModal && (
        <>
          <div
            style={styles.overlay}
            onClick={() => setShowProductModal(false)}
          ></div>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>
              {productAction === "edit" ? "แก้ไขสินค้า" : "เพิ่มสินค้า"}
            </h2>
            <form onSubmit={handleProductSubmit}>
              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>ชื่อสินค้า:</label>
                <input
                  type="text"
                  value={productForm.name}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  style={styles.modalInput}
                  disabled={!user.isAdmin}
                  required
                />
              </div>

              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>Vendor:</label>
                <input
                  type="text"
                  value={productForm.vendor}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      vendor: e.target.value,
                    }))
                  }
                  style={styles.modalInput}
                  disabled={!user.isAdmin}
                  required
                />
              </div>

              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>ราคา (Price):</label>
                <input
                  type="number"
                  step="0.01"
                  value={productForm.price || ''}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      price: e.target.value,
                    }))
                  }
                  style={styles.modalInput}
                  disabled={!user.isAdmin}
                />
              </div>

              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>เกรด (Grade):</label>
                <input
                  type="text"
                  value={productForm.grade || ''}
                  onChange={(e) =>
                    setProductForm((prev) => ({
                      ...prev,
                      grade: e.target.value,
                    }))
                  }
                  style={styles.modalInput}
                  disabled={!user.isAdmin}
                />
              </div>

              {user.isAdmin && (
                <div style={styles.modalButtonGroup}>
                  <button type="submit" style={styles.confirmButton}>
                    บันทึก
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowProductModal(false)}
                    style={styles.cancelButton}
                  >
                    ยกเลิก
                  </button>
                  {productAction === "edit" && (
                    <button
                      type="button"
                      onClick={() => handleProductDelete(productForm.id)}
                      style={styles.deleteButton}
                    >
                      ลบ
                    </button>
                  )}
                </div>
              )}
            </form>
          </div>
        </>
      )}

      {/* Booking Modal */}
      {showBookingForm && (
        <>
          <div
            style={styles.overlay}
            onClick={() => setShowBookingForm(false)}
          ></div>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>จองรถคันที่ {selectedTruck}</h2>
            <form onSubmit={handleBooking}>
              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>Department:</label>
                <select
                  value={bookingForm.department}
                  onChange={(e) =>
                    setBookingForm((prev) => ({
                      ...prev,
                      department: e.target.value,
                    }))
                  }
                  style={styles.modalSelect}
                  disabled={!user.isAdmin}
                >
                  {locations.length > 0 ? (
                    locations.map((l) => (
                      <option key={l.id} value={l.name}>
                        {l.name}
                      </option>
                    ))
                  ) : (
                    <option value={bookingForm.department}>
                      {bookingForm.department}
                    </option>
                  )}
                </select>
              </div>
              {/* Location (display-only) */}
              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>Location:</label>
                {user.isAdmin ? (
                  <select
                    value={bookingForm.department}
                    onChange={(e) =>
                      setBookingForm((prev) => ({
                        ...prev,
                        department: e.target.value,
                      }))
                    }
                    style={styles.modalSelect}
                  >
                    {locations.map((l) => (
                      <option key={l.id} value={l.name}>{l.name}</option>
                    ))}
                    {locations.length === 0 && (
                      <option value={bookingForm.department}>{bookingForm.department}</option>
                    )}
                  </select>
                ) : (
                  <input
                    type="text"
                    value={bookingForm.department}
                    style={{
                      ...styles.modalInput,
                      backgroundColor: '#e9ecef',
                      cursor: 'not-allowed'
                    }}
                    disabled
                  />
                )}
              </div>

              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>เปอร์เซ็นต์การจอง:</label>
                <select
                  value={bookingForm.percentage}
                  onChange={(e) =>
                    setBookingForm((prev) => ({
                      ...prev,
                      percentage: parseInt(e.target.value),
                    }))
                  }
                  style={styles.modalSelect}
                >
                  {getAvailablePercentage(
                    selectedTruck,
                    bookingForm.productId
                  ) >= 50 && <option value={50}>50%</option>}
                  {getAvailablePercentage(
                    selectedTruck,
                    bookingForm.productId
                  ) === 100 && <option value={100}>100%</option>}
                </select>
              </div>

              <div style={styles.modalFormGroup}>
                <label style={styles.modalLabel}>วันที่จอง:</label>
                <input
                  type="date"
                  value={bookingForm.bookingDate}
                  onChange={(e) =>
                    setBookingForm((prev) => ({
                      ...prev,
                      bookingDate: e.target.value,
                    }))
                  }
                  style={styles.modalInput}
                  required
                />
              </div>

              <div style={styles.modalButtonGroup}>
                <button type="submit" style={styles.confirmButton}>
                  ยืนยันการจอง
                </button>
                <button
                  type="button"
                  onClick={() => setShowBookingForm(false)}
                  style={styles.cancelButton}
                >
                  ยกเลิก
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Location Management Modal */}
      {showLocationModal && user.username === 'adminscrap' && (
        <>
          <div style={styles.overlay} onClick={() => setShowLocationModal(false)}></div>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>จัดการ Location</h2>
            <form onSubmit={handleAddLocation} style={{ marginBottom: '15px' }}>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input
                  type="text"
                  placeholder="เพิ่ม location ใหม่"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  style={{ ...styles.modalInput, flex: 1 }}
                />
                <button
                  type="submit"
                  disabled={!newLocation.trim()}
                  style={{
                    ...styles.confirmButton,
                    opacity: newLocation.trim() ? 1 : 0.6,
                    cursor: newLocation.trim() ? 'pointer' : 'not-allowed'
                  }}
                >เพิ่ม</button>
              </div>
            </form>
            <div style={{ maxHeight: '250px', overflowY: 'auto', border: '1px solid #ecf0f1', borderRadius: '8px' }}>
              {loadingLocations && (
                <div style={{ padding: '10px', fontSize: '14px' }}>กำลังโหลด...</div>
              )}
              {!loadingLocations && locations.length === 0 && (
                <div style={{ padding: '10px', fontSize: '14px', color: '#7f8c8d' }}>ไม่มี location</div>
              )}
              {locations.map((l) => (
                <div key={l.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderBottom: '1px solid #ecf0f1' }}>
                  <span>{l.name}</span>
                  <button
                    onClick={() => handleDeleteLocation(l.id, l.name)}
                    style={{ ...styles.deleteButton, padding: '6px 10px' }}
                  >ลบ</button>
                </div>
              ))}
            </div>
            {locationError && (
              <div style={{ color: '#e74c3c', marginTop: '10px' }}>{locationError}</div>
            )}
            <div style={styles.modalButtonGroup}>
              <button
                type="button"
                onClick={() => fetchLocations()}
                style={{ ...styles.confirmButton, backgroundColor: '#3498db' }}
              >รีเฟรช</button>
              <button
                type="button"
                onClick={() => setShowLocationModal(false)}
                style={styles.cancelButton}
              >ปิด</button>
            </div>
          </div>
        </>
      )}

      {/* User Management Modal */}
      {showUserModal && user.username === 'adminscrap' && (
        <>
          <div style={styles.overlay} onClick={() => setShowUserModal(false)}></div>
          <div style={styles.modal}>
            <h2 style={styles.modalTitle}>จัดการผู้ใช้</h2>
            {userLoading && <div style={{ marginBottom: 10 }}>กำลังโหลด...</div>}
            {userError && <div style={{ color: '#e74c3c', marginBottom: 10 }}>{userError}</div>}
            <div style={{ maxHeight: 260, overflowY: 'auto', border: '1px solid #ecf0f1', borderRadius: 8, marginBottom: 15 }}>
              {usersList.map((u) => (
                <div key={u.id} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px', borderBottom: '1px solid #f0f0f0' }}>
                  <div style={{ flex: 1 }}>
                    <strong>{u.username}</strong>
                    <div style={{ fontSize: 12, color: '#7f8c8d' }}>{u.department}</div>
                  </div>
                  <button
                    onClick={() => openEditUser(u)}
                    style={{ ...styles.confirmButton, padding: '6px 10px', backgroundColor: '#3498db' }}
                  >แก้ไข</button>
                  {u.username !== 'adminscrap' && (
                    <button
                      onClick={() => deleteUser(u)}
                      style={{ ...styles.deleteButton, padding: '6px 10px' }}
                    >ลบ</button>
                  )}
                </div>
              ))}
              {!userLoading && usersList.length === 0 && (
                <div style={{ padding: 12, color: '#7f8c8d' }}>ไม่มีผู้ใช้</div>
              )}
            </div>
            {editUser && (
              <form onSubmit={submitEditUser} style={{ border: '1px solid #ecf0f1', borderRadius: 8, padding: 12, marginBottom: 10 }}>
                <h3 style={{ marginTop: 0, fontSize: 16 }}>แก้ไข: {editUser.username}</h3>
                <div style={{ marginBottom: 10 }}>
                  <label style={styles.modalLabel}>รหัสผ่านใหม่ (ว่าง = ไม่เปลี่ยน)</label>
                  <input type="password" value={editPassword} onChange={(e)=>setEditPassword(e.target.value)} style={styles.modalInput} />
                </div>
                <div style={{ marginBottom: 10 }}>
                  <label style={styles.modalLabel}>Department</label>
                  <select value={editDepartment} onChange={(e)=>setEditDepartment(e.target.value)} style={styles.modalSelect}>
                    {locations.map(l => <option key={l.id} value={l.name}>{l.name}</option>)}
                    {locations.length===0 && <option value={editDepartment}>{editDepartment}</option>}
                  </select>
                </div>
                <div style={styles.modalButtonGroup}>
                  <button type="submit" style={styles.confirmButton}>บันทึก</button>
                  <button type="button" onClick={()=>setEditUser(null)} style={styles.cancelButton}>ยกเลิก</button>
                </div>
              </form>
            )}
            <div style={styles.modalButtonGroup}>
              <button type="button" onClick={()=>loadUsers()} style={{ ...styles.confirmButton, backgroundColor:'#9b59b6' }}>รีเฟรช</button>
              <button type="button" onClick={()=>setShowUserModal(false)} style={styles.cancelButton}>ปิด</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
