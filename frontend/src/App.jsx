
import { useEffect, useState } from "react";
import { apiRequest } from "./services/api";
import "./App.css";

function App() {
  const [forma, setForma] = useState("login");

  const [perdoruesi, setPerdoruesi] = useState(() => {
    const token = localStorage.getItem("token");
    const email = localStorage.getItem("email");
    const roli = localStorage.getItem("roli");

    return token ? { email, roli } : null;
  });

  const [checkingSession, setCheckingSession] = useState(true);

  const [teDhenat, setTeDhenat] = useState({
    emri: "",
    mbiemri: "",
    email: "",
    password: "",
  });

  const [gabimi, setGabimi] = useState("");
  const [loading, setLoading] = useState(false);

  // Kontrollimi i sesionit kur hapet ose rifreskohet faqja
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setCheckingSession(false);
      return;
    }

    apiRequest("/auth/me")
      .then((data) => {
        setPerdoruesi(data);
        localStorage.setItem("email", data.email);
        localStorage.setItem("roli", data.roli);
      })
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("email");
        localStorage.removeItem("roli");
        setPerdoruesi(null);
      })
      .finally(() => {
        setCheckingSession(false);
      });
  }, []);

  const handleChange = (e) => {
    setTeDhenat({
      ...teDhenat,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGabimi("");
    setLoading(true);

    const endpoint =
      forma === "login" ? "/auth/login" : "/auth/register";

    try {
      const data = await apiRequest(endpoint, {
        method: "POST",
        body: JSON.stringify(teDhenat),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("email", data.email);
      localStorage.setItem("roli", data.roli);

      setPerdoruesi({
        email: data.email,
        roli: data.roli,
      });

      setTeDhenat({
        emri: "",
        mbiemri: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setGabimi(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("email");
    localStorage.removeItem("roli");

    setPerdoruesi(null);
    setForma("login");
    setGabimi("");
  };

  // Shfaqet derisa te kontrollohet tokeni
  if (checkingSession) {
    return (
      <div className="app">
        Duke kontrolluar sesionin...
      </div>
    );
  }

  // Dashboard pas kyçjes
  if (perdoruesi) {
    return (
      <div className="app">
        <header className="header">
          <h2>
            Blood<span>Link</span>
          </h2>

          <button className="logout-button" onClick={handleLogout}>
            Dil
          </button>
        </header>

        <main className="dashboard">
          <p className="eyebrow">DASHBOARD</p>

          <h1>Mire se erdhe ne BloodLink!</h1>

          <p className="welcome-text">
            Je kyçur me sukses ne llogarine tende.
          </p>

          <div className="user-card">
            <div className="user-icon">♥</div>

            <div>
              <h3>{perdoruesi.email}</h3>
              <p>Roli: {perdoruesi.roli}</p>
            </div>
          </div>

          <p className="dashboard-note">
            BloodLink – Bashkohemi per te shpetuar jete.
          </p>
        </main>
      </div>
    );
  }

  // Forma e kyçjes dhe regjistrimit
  return (
    <div className="app">
      <header className="header">
        <h2>
          Blood<span>Link</span>
        </h2>

        <p>Connecting lives through blood donation.</p>
      </header>

      <main className="auth-container">
        <section className="welcome-section">
          <p className="eyebrow">BLOOD DONATION PLATFORM</p>

          <h1>
            Give Blood.
            <br />
            Save Lives.
          </h1>

          <p>
            Bashkohu me BloodLink dhe kontribuo ne
            shpetimin e jetes se njerezve.
          </p>
        </section>

        <section className="auth-card">
          <div className="auth-tabs">
            <button
              className={forma === "login" ? "active" : ""}
              onClick={() => {
                setForma("login");
                setGabimi("");
              }}
              type="button"
            >
              Kyçu
            </button>

            <button
              className={forma === "register" ? "active" : ""}
              onClick={() => {
                setForma("register");
                setGabimi("");
              }}
              type="button"
            >
              Regjistrohu
            </button>
          </div>

          <h2>
            {forma === "login"
              ? "Mire se u ktheve!"
              : "Krijo llogarine"}
          </h2>

          <p className="form-description">
            {forma === "login"
              ? "Kyçu ne llogarine tende."
              : "Regjistrohu si dhurues i gjakut."}
          </p>

          <form onSubmit={handleSubmit}>
            {forma === "register" && (
              <>
                <label>Emri</label>

                <input
                  type="text"
                  name="emri"
                  placeholder="Emri"
                  value={teDhenat.emri}
                  onChange={handleChange}
                  required
                />

                <label>Mbiemri</label>

                <input
                  type="text"
                  name="mbiemri"
                  placeholder="Mbiemri"
                  value={teDhenat.mbiemri}
                  onChange={handleChange}
                  required
                />
              </>
            )}

            <label>Email</label>

            <input
              type="email"
              name="email"
              placeholder="example@email.com"
              value={teDhenat.email}
              onChange={handleChange}
              required
            />

            <label>Password</label>

            <input
              type="password"
              name="password"
              placeholder="Minimum 8 karaktere"
              value={teDhenat.password}
              onChange={handleChange}
              minLength={8}
              required
            />

            {gabimi && (
              <p className="error-message">{gabimi}</p>
            )}

            <button
              className="submit-button"
              type="submit"
              disabled={loading}
            >
              {loading
                ? "Duke procesuar..."
                : forma === "login"
                  ? "Kyçu"
                  : "Regjistrohu"}
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
