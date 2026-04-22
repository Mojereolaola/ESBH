import { useState } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("home");

  const [cart, setCart] = useState([]);

  const [bookingForm, setBookingForm] = useState({
    name: "",
    service: "",
    date: "",
    time: "",
  });

  
  const [user, setUser] = useState({
    name: "ESBH User",
    email: "user@example.com",
    role: "Customer",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState(user);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.log(error);
      alert(error.message);
    }
  };

  
  const products = [
    {
      id: 1,
      name: "Lip Combo",
      price: "₦5,000",
      desc: "Smooth, shiny and long-lasting 2-in-1",
      image: "/images/Lip combo.jpeg",
    },
    {
      id: 2,
      name: "Lip Liner",
      price: "₦2,000",
      desc: "Each Lip liner goes for that price",
      image: "/images/Lip Liner.jpeg",
    },
    {
      id: 3,
      name: "Lip Gloss",
      price: "₦3,000",
      desc: "Bold matte finish for all touch",
      image: "/images/Lip gloss.jpeg",
    },
    {
      id: 4,
      name: "Bob Wig",
      price: "₦100,000",
      desc: "Buss down silk bob wig",
      image: "/images/Bob wig1.jpg",
    },
    {
      id: 5,
      name: "Pixel Curl",
      price: "₦150,000",
      desc: "Soft curly silk pixel curl",
      image: "/images/Pixel Curl.png",
    },
    {
      id: 6,
      name: "Bone Straight",
      price: "₦300,000",
      desc: "Buss down silk bone straight",
      image: "/images/Bone straight.jpg",
    },
  ];

  
  const services = [
    { id: 1, name: "Make Up", desc: "Face Beautification" },
    { id: 2, name: "Lashes", desc: "Classic, Hybrid & Volume Lashes" },
    { id: 3, name: "Nails", desc: "Manicure, Pedicure & Nail Art" },
    { id: 4, name: "Barbing", desc: "Clean fades & stylish cuts" },
    { id: 5, name: "Braiding", desc: "All braiding styles available" },
    { id: 6, name: "Wig Installation", desc: "Frontal, closure & styling" },
    { id: 7, name: "Facial Treatment", desc: "Skin glow & deep cleansing" },
    { id: 8, name: "Massage", desc: "Relaxation & body care" },
    { id: 9, name: "Pedicure", desc: "Deep cleansing for feet" },
  ];

    const addToCart = (product) => {
    setCart([...cart, product]);
    alert(`${product.name} added to cart 🛒`);
  };

  const removeFromCart = (index) => {
    setCart(cart.filter((_, i) => i !== index));
  };

  const handleBookingChange = (e) => {
    setBookingForm({
      ...bookingForm,
      [e.target.name]: e.target.value,
    });
  };

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    alert("Booking successful ✨");
    setBookingForm({
      name: "",
      service: "",
      date: "",
      time: "",
    });
  };

  const handleProfileSave = () => {
    setUser(editForm);
    setIsEditing(false);
    alert("Profile updated ✨");
  };

  return (
    <div className="dashboard">

       <div className="sidebar">
        <h2>ESBH</h2>

        <p onClick={() => setActivePage("home")}>Home</p>
        <p onClick={() => setActivePage("products")}>Products</p>
        <p onClick={() => setActivePage("services")}>Services</p>
        <p onClick={() => setActivePage("booking")}>Booking</p>
        <p onClick={() => setActivePage("orders")}>Orders ({cart.length})</p>
        <p onClick={() => setActivePage("profile")}>Profile</p>

        <button onClick={handleLogout}>Logout</button>
      </div>

     
      <div className="content">

          {activePage === "home" && (
          <div>
            <h1>Welcome to ESBH </h1> 
            <p>Trust us with your beauty and maintenance✨</p>
             <div className="about"> <h2>About Us</h2>
              <p> At EOLA STARR BEAUTY HOME, 
                we specialize in enhancing beauty through 
                premium lip products, professional makeup, 
                Lashes and Nails services, Unisex hair styling, 
                different types of Wigs and personalized beauty care.
                Our goal is to make every client feel confident, radiant, 
                and convienent with our Products. </p>
            </div>            
          </div>
        )}

      
        {activePage === "products" && (
          <div className="section">
            <h2>Products</h2>

            <div className="product-grid">
              {products.map((product) => (
                <div className="product-card" key={product.id}>

                  {product.image && (
                    <img src={product.image} alt={product.name} />
                  )}

                  <h3>{product.name}</h3>
                  <p>{product.desc}</p>
                  <p className="price">{product.price}</p>

                  <button onClick={() => addToCart(product)}>
                    Add to Cart
                  </button>

                </div>
              ))}
            </div>
          </div>
        )}
     {activePage === "services" && (
          <div className="section">
            <h2>Services</h2>

            <div className="service-grid">
              {services.map((service) => (
                <div className="service-card" key={service.id}>
               <h3>{service.name}</h3>
                  <p>{service.desc}</p>

                  <button
                    onClick={() => {
                      setBookingForm({
                        ...bookingForm,
                        service: service.name,
                      });
                      setActivePage("booking");
                    }}
                  >
                    Book Service
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
    {activePage === "booking" && (
          <div className="section">
            <h2>Book Appointment</h2>

            <form className="booking-form" onSubmit={handleBookingSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={bookingForm.name}
                onChange={handleBookingChange}
                required
              />

              <select
                name="service"
                value={bookingForm.service}
                onChange={handleBookingChange}
                required
              >
                <option value="">Select Service</option>
                {services.map((s) => (
                  <option key={s.id} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>

              <input
                type="date"
                name="date"
                value={bookingForm.date}
                onChange={handleBookingChange}
                required
              />

              <input
                type="time"
                name="time"
                value={bookingForm.time}
                onChange={handleBookingChange}
                required
              />

              <button type="submit">Confirm Booking</button>
            </form>
          </div>
        )}

     {activePage === "orders" && (
          <div className="section">
            <h2>Your Cart 🛒</h2>

            {cart.length === 0 ? (
              <p>No items in cart yet.</p>
            ) : (
              <div className="product-grid">
                {cart.map((item, index) => (
                  <div className="product-card" key={index}>

                    {item.image && (
                      <img src={item.image} alt={item.name} />
                    )}

                    <h3>{item.name}</h3>
                    <p>{item.desc}</p>
                    <p className="price">{item.price}</p>

                    <button onClick={() => removeFromCart(index)}>
                      Remove
                    </button>

                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      
        {activePage === "profile" && (
          <div className="section">
            <h2>Your Profile </h2>

            <div className="profile-card">

              {!isEditing ? (
                <>
                  <h3>{user.name}</h3>
                  <p>{user.email}</p>
                  <p>{user.role}</p>

                  <button onClick={() => {
                    setEditForm(user);
                    setIsEditing(true);
                  }}>
                    Edit Profile
                  </button>
                </>
              ) : (
                <>
                  <input
                    name="name"
                    value={editForm.name}
                    onChange={(e) =>
                      setEditForm({ ...editForm, name: e.target.value })
                    }
                  />

                  <input
                    name="email"
                    value={editForm.email}
                    onChange={(e) =>
                      setEditForm({ ...editForm, email: e.target.value })
                    }
                  />

                  <select
                    name="role"
                    value={editForm.role}
                    onChange={(e) =>
                      setEditForm({ ...editForm, role: e.target.value })
                    }
                  >
                    <option value="Customer">Customer</option>
                    <option value="Admin">Admin</option>
                  </select>

                  <button onClick={handleProfileSave}>Save</button>
                  <button onClick={() => setIsEditing(false)}>Cancel</button>
                </>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
}