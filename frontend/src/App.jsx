
import { useEffect, useMemo, useState } from "react";
import { apiRequest } from "./services/api";
import "./App.css";

const GRUPET_E_GJAKUT = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

function dataSotme() {
  const sot = new Date();
  const viti = sot.getFullYear();
  const muaji = String(sot.getMonth() + 1).padStart(2, "0");
  const dita = String(sot.getDate()).padStart(2, "0");
  return `${viti}-${muaji}-${dita}`;
}

function App() {
  const [forma, setForma] = useState("login");
  const [perdoruesi, setPerdoruesi] = useState(() => {
    const token = localStorage.getItem("token");
    return token
      ? {
          email: localStorage.getItem("email"),
          roli: localStorage.getItem("roli"),
        }
      : null;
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

  // Dashboard
  const [faqjaAktive, setFaqjaAktive] = useState("dashboard");
  const [dhuruesit, setDhuruesit] = useState([]);
  const [njesite, setNjesite] = useState([]);
  const [loadingDhuruesit, setLoadingDhuruesit] = useState(false);
  const [loadingNjesite, setLoadingNjesite] = useState(false);
  const [dashboardError, setDashboardError] = useState("");
  const [mesazhi, setMesazhi] = useState("");

  const [kerkimiDhuruesve, setKerkimiDhuruesve] = useState("");
  const [grupiZgjedhur, setGrupiZgjedhur] = useState("A+");
  const [dhuruesiZgjedhur, setDhuruesiZgjedhur] = useState(null);

  // Regjistrimi i dhuruesit
  const [formaDhuruesit, setFormaDhuruesit] = useState(false);
  const [dhuruesiRi, setDhuruesiRi] = useState({
    emri: "",
    mbiemri: "",
    email: "",
    telefoni: "",
    grupiGjakut: "A+",
    disponueshem: true,
  });
  const [savingDonor, setSavingDonor] = useState(false);

  // Regjistrimi i dhurimit
  const [formaDhurimit, setFormaDhurimit] = useState({
    dataDhurimit: dataSotme(),
    sasia: "",
    grupiGjakut: "A+",
    rezultatiKontrollit: "Negativ",
  });
  const [savingDonation, setSavingDonation] = useState(false);

  // Interesimi demonstrues i dhuruesit
  const [interesimPerDhurim, setInteresimPerDhurim] = useState(false);

  // Kontrollimi i sesionit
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
      .finally(() => setCheckingSession(false));
  }, []);

  const roli = (perdoruesi?.roli || "DHURUES").toUpperCase();
  const eshteDhurues = roli === "DHURUES";
  const eshteStaf = roli === "STAF_MJEKESOR";
  const eshteAdmin = roli === "ADMIN";
  const kaQasjeNeMenaxhim = eshteStaf || eshteAdmin;

  // Ngarkimi i te dhenave per stafin dhe administratorin
  useEffect(() => {
    if (!perdoruesi || !kaQasjeNeMenaxhim) return;

    ngarkoDhuruesit();
    kerkoInventarin(grupiZgjedhur);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [perdoruesi]);

  // Autentikimi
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
    setDashboardError("");
    setMesazhi("");
    setFaqjaAktive("dashboard");
  };

  // Ngarkimi i dhuruesve
  async function ngarkoDhuruesit() {
    setLoadingDhuruesit(true);
    setDashboardError("");

    try {
      const data = await apiRequest("/dhuruesit");
      setDhuruesit(Array.isArray(data) ? data : []);
    } catch (error) {
      setDashboardError(
        `Nuk u arrit te merren dhuruesit: ${error.message}`
      );
    } finally {
      setLoadingDhuruesit(false);
    }
  }

  // Kerkimi i inventarit sipas grupit te gjakut
  async function kerkoInventarin(grupiGjakut) {
    if (!grupiGjakut) return;

    setGrupiZgjedhur(grupiGjakut);
    setLoadingNjesite(true);
    setDashboardError("");

    try {
      const data = await apiRequest(
        `/inventari/njesite?grupiGjakut=${encodeURIComponent(
          grupiGjakut
        )}&sasia=0.01`
      );

      setNjesite(Array.isArray(data) ? data : []);
    } catch (error) {
      setNjesite([]);
      setDashboardError(
        `Nuk u arrit te merret inventari: ${error.message}`
      );
    } finally {
      setLoadingNjesite(false);
    }
  }

  // Regjistrimi i dhuruesit
  async function regjistroDhuruesin(e) {
    e.preventDefault();

    setSavingDonor(true);
    setMesazhi("");
    setDashboardError("");

    try {
      await apiRequest("/dhuruesit", {
        method: "POST",
        body: JSON.stringify(dhuruesiRi),
      });

      setMesazhi("Dhuruesi u regjistrua me sukses.");

      setDhuruesiRi({
        emri: "",
        mbiemri: "",
        email: "",
        telefoni: "",
        grupiGjakut: "A+",
        disponueshem: true,
      });

      setFormaDhuruesit(false);
      await ngarkoDhuruesit();
    } catch (error) {
      setDashboardError(
        `Regjistrimi deshtoi: ${error.message}`
      );
    } finally {
      setSavingDonor(false);
    }
  }

  // Regjistrimi i dhurimit
  async function regjistroDhurimin(e) {
    e.preventDefault();

    setSavingDonation(true);
    setMesazhi("");
    setDashboardError("");

    try {
      await apiRequest("/inventari/dhurimet", {
        method: "POST",
        body: JSON.stringify({
          dataDhurimit: formaDhurimit.dataDhurimit,
          sasia: Number(formaDhurimit.sasia),
          grupiGjakut: formaDhurimit.grupiGjakut,
          rezultatiKontrollit: formaDhurimit.rezultatiKontrollit,
        }),
      });

      setMesazhi("Dhurimi u dergua me sukses per regjistrim.");

      setFormaDhurimit({
        dataDhurimit: dataSotme(),
        sasia: "",
        grupiGjakut: "A+",
        rezultatiKontrollit: "Negativ",
      });
    } catch (error) {
      setDashboardError(
        `Regjistrimi i dhurimit deshtoi: ${error.message}`
      );
    } finally {
      setSavingDonation(false);
    }
  }

  // Filtrimi i dhuruesve
  const dhuruesitEFiltruar = useMemo(() => {
    const kerkimi = kerkimiDhuruesve.trim().toLowerCase();

    if (!kerkimi) return dhuruesit;

    return dhuruesit.filter((d) =>
      `${d.emri ?? ""} ${d.mbiemri ?? ""} ${d.email ?? ""} ${
        d.grupiGjakut ?? ""
      }`
        .toLowerCase()
        .includes(kerkimi)
    );
  }, [dhuruesit, kerkimiDhuruesve]);

  // Statistikat
  const numriDhuruesveDisponueshem = dhuruesit.filter(
    (d) => d.disponueshem === true
  ).length;

  const numriDhuruesveAktiv = dhuruesit.filter(
    (d) => (d.statusi || "").toUpperCase() === "AKTIV"
  ).length;

  const sasiaTotale = njesite.reduce(
    (total, n) => total + (Number(n.sasia) || 0),
    0
  );

  if (checkingSession) {
    return (
      <div className="loading-screen">
        Duke kontrolluar sesionin...
      </div>
    );
  }

  // DASHBOARD
  if (perdoruesi) {
    const titulliFaqes =
      faqjaAktive === "dashboard"
        ? eshteDhurues
          ? "Profili im"
          : "Dashboard"
        : faqjaAktive === "dhuruesit"
        ? "Menaxhimi i dhuruesve"
        : faqjaAktive === "inventari"
        ? "Inventari i gjakut"
        : "Regjistrimi i dhurimeve";

    return (
      <div className="app-shell">
        <aside className="sidebar">
          <div className="brand">
            <span className="brand-mark">♥</span>
            <span>
              Blood<strong>Link</strong>
            </span>
          </div>

          <p className="sidebar-label">MENU KRYESORE</p>

          <button
            className={`nav-link ${
              faqjaAktive === "dashboard" ? "active" : ""
            }`}
            onClick={() => setFaqjaAktive("dashboard")}
          >
            <span>▦</span>{" "}
            {eshteDhurues ? "Profili im" : "Dashboard"}
          </button>

          {kaQasjeNeMenaxhim && (
            <>
              <button
                className={`nav-link ${
                  faqjaAktive === "dhuruesit" ? "active" : ""
                }`}
                onClick={() => setFaqjaAktive("dhuruesit")}
              >
                <span>♙</span> Dhuruesit
              </button>

              <button
                className={`nav-link ${
                  faqjaAktive === "inventari" ? "active" : ""
                }`}
                onClick={() => setFaqjaAktive("inventari")}
              >
                <span>♡</span> Inventari i gjakut
              </button>

              <button
                className={`nav-link ${
                  faqjaAktive === "dhurimet" ? "active" : ""
                }`}
                onClick={() => setFaqjaAktive("dhurimet")}
              >
                <span>🩸</span> Regjistro dhurim
              </button>
            </>
          )}

          <div className="sidebar-bottom">
            <div className="user-mini">
              <div className="avatar">
                {(perdoruesi.email || "U").charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>{perdoruesi.email}</strong>
                <small>{perdoruesi.roli || "Perdorues"}</small>
              </div>
            </div>

            <button className="logout-link" onClick={handleLogout}>
              ↪ Dil nga llogaria
            </button>
          </div>
        </aside>

        <main className="main-area">
          <header className="topbar">
            <div>
              <span className="topbar-kicker">
                BLOOD DONATION MANAGEMENT
              </span>
              <h2>{titulliFaqes}</h2>
            </div>

            <div className="topbar-user">
              <span className="online-dot" />
              {roli.replaceAll("_", " ")}
            </div>
          </header>

          <div className="page-content">
            {dashboardError && (
              <div className="alert alert-error">
                {dashboardError}
                <button onClick={() => setDashboardError("")}>×</button>
              </div>
            )}

            {mesazhi && (
              <div className="alert alert-success">
                {mesazhi}
                <button onClick={() => setMesazhi("")}>×</button>
              </div>
            )}

            {/* DASHBOARD I DHURUESIT */}
            {faqjaAktive === "dashboard" && eshteDhurues && (
              <>
                <section className="donor-welcome-card donor-welcome-enhanced">
                  <div>
                    <p className="eyebrow">
                      HAPESIRA PERSONALE E DHURUESIT
                    </p>
                    <h1>Mire se erdhe ne BloodLink!</h1>
                    <p>
                      Faleminderit qe je pjese e komunitetit te
                      dhuruesve. Cdo dhurim mund te beje ndryshimin.
                    </p>
                    <span className="donor-email-chip">
                      {perdoruesi.email}
                    </span>
                  </div>

                  <div className="donor-heart">♥</div>
                </section>

                <section className="donor-summary-grid">
                  <article className="donor-summary-card">
                    <span className="donor-summary-icon">🩸</span>
                    <small>Grupi im i gjakut</small>
                    <strong className="donor-value-muted">
                      Nuk eshte i lidhur
                    </strong>
                    <span className="donor-card-hint">
                      Kontakto stafin per konfirmim
                    </span>
                  </article>

                  <article className="donor-summary-card">
                    <span className="donor-summary-icon">📅</span>
                    <small>Dhurova per here te fundit</small>
                    <strong className="donor-value-muted">
                      Nuk ka te dhena
                    </strong>
                    <span className="donor-card-hint">
                      Nuk ka lidhje personale me regjistrimet e dhurimeve
                    </span>
                  </article>

                  <article className="donor-summary-card">
                    <span className="donor-summary-icon">♡</span>
                    <small>Interesimi per dhurim</small>
                    <strong
                      className={
                        interesimPerDhurim
                          ? "donor-ready"
                          : "donor-not-ready"
                      }
                    >
                      {interesimPerDhurim ? "I shprehur" : "Ende jo"}
                    </strong>
                    <span className="donor-card-hint">
                      Vetem demonstrim ne kete sesion
                    </span>
                  </article>
                </section>

                <section className="content-grid donor-content-grid">
                  <article className="panel donor-history-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Historiku i dhurimeve</h3>
                        <p>Regjistrimet e dhurimeve</p>
                      </div>
                      <span className="panel-icon">▤</span>
                    </div>

                    <div className="donor-empty-history">
                      <span className="history-icon">📋</span>
                      <strong>
                        Historiku personal nuk eshte i disponueshem
                      </strong>
                      <p>
                        Modeli aktual i dhurimeve nuk e lidh nje
                        regjistrim me llogarine e dhuruesit.
                      </p>
                    </div>
                  </article>

                  <article className="panel donor-next-step-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Deshiron te dhurosh perseri?</h3>
                        <p>
                          Shprehe interesimin tend per nje dhurim te
                          ardhshem.
                        </p>
                      </div>
                      <span className="panel-icon">♥</span>
                    </div>

                    <div className="donor-callout">
                      <strong>
                        {interesimPerDhurim
                          ? "Interesimi u shenua ne kete pamje"
                          : "Behu pjese e nje veprimi qe shpeton jete"}
                      </strong>

                      <p>
                        {interesimPerDhurim
                          ? "Ky eshte vetem demonstrim ne frontend. Nuk eshte derguar kerkese ne databaze."
                          : "Kontakto stafin mjekesor per rezervim ose konfirmim te dhurimit."}
                      </p>
                    </div>

                    <button
                      className="primary-button full-button"
                      onClick={() =>
                        setInteresimPerDhurim((v) => !v)
                      }
                    >
                      {interesimPerDhurim
                        ? "Anulo interesimin (demonstrim)"
                        : "Dua te dhuroj perseri"}
                    </button>

                    <p className="donor-demo-note">
                      Shenim: ky veprim nuk ruhet ne databaze dhe nuk
                      e njofton stafin.
                    </p>
                  </article>
                </section>
              </>
            )}

            {/* DASHBOARD I STAFIT */}
            {faqjaAktive === "dashboard" && eshteStaf && (
              <>
                <section className="welcome-banner">
                  <div>
                    <p className="eyebrow">
                      PANELI I STAFIT MJEKESOR
                    </p>
                    <h1>Mire se erdhe ne BloodLink!</h1>
                    <p>
                      Menaxho dhuruesit dhe ndiq gjendjen e inventarit
                      te gjakut.
                    </p>
                  </div>
                  <div className="banner-heart">♥</div>
                </section>

                <section className="stats-grid">
                  <article className="stat-card">
                    <div className="stat-icon rose">♙</div>
                    <div>
                      <span>Gjithsej dhurues</span>
                      <strong>
                        {loadingDhuruesit ? "..." : dhuruesit.length}
                      </strong>
                      <small>
                        {numriDhuruesveDisponueshem} te disponueshem
                      </small>
                    </div>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon red">♡</div>
                    <div>
                      <span>Njesi ne grupin {grupiZgjedhur}</span>
                      <strong>
                        {loadingNjesite ? "..." : njesite.length}
                      </strong>
                      <small>
                        Sasia totale: {sasiaTotale.toLocaleString("sq-AL")}
                      </small>
                    </div>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon gold">⌕</div>
                    <div>
                      <span>Grupet e gjakut</span>
                      <strong>8</strong>
                      <small>Grupet e mbeshtetura</small>
                    </div>
                  </article>
                </section>

                <section className="content-grid">
                  <article className="panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Dhuruesit e fundit</h3>
                        <p>Te dhenat nga Moduli 1</p>
                      </div>

                      <button
                        className="text-button"
                        onClick={() => setFaqjaAktive("dhuruesit")}
                      >
                        Shiko te gjithe →
                      </button>
                    </div>

                    {loadingDhuruesit ? (
                      <p className="empty-state">
                        Duke ngarkuar dhuruesit...
                      </p>
                    ) : dhuruesit.length === 0 ? (
                      <p className="empty-state">
                        Nuk ka ende dhurues ne databaze.
                      </p>
                    ) : (
                      <div className="table-wrap">
                        <table>
                          <thead>
                            <tr>
                              <th>Dhuruesi</th>
                              <th>Grupi</th>
                              <th>Statusi</th>
                              <th>Disponueshmeria</th>
                              <th></th>
                            </tr>
                          </thead>

                          <tbody>
                            {dhuruesit.slice(0, 5).map((d) => (
                              <tr key={d.id}>
                                <td>
                                  <strong>
                                    {d.emri} {d.mbiemri}
                                  </strong>
                                  <small>{d.email}</small>
                                </td>

                                <td>
                                  <span className="blood-tag">
                                    {d.grupiGjakut || "-"}
                                  </span>
                                </td>

                                <td>
                                  <span
                                    className={`status ${
                                      d.statusi === "AKTIV"
                                        ? "status-active"
                                        : "status-muted"
                                    }`}
                                  >
                                    {d.statusi || "-"}
                                  </span>
                                </td>

                                <td>
                                  <span
                                    className={`status ${
                                      d.disponueshem
                                        ? "status-active"
                                        : "status-muted"
                                    }`}
                                  >
                                    {d.disponueshem
                                      ? "I disponueshem"
                                      : "Jo i disponueshem"}
                                  </span>
                                </td>

                                <td>
                                  <button
                                    className="small-action"
                                    onClick={() => {
                                      setDhuruesiZgjedhur(d);
                                      kerkoInventarin(d.grupiGjakut);
                                      setFaqjaAktive("inventari");
                                    }}
                                  >
                                    Inventari
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </article>

                  <article className="panel inventory-preview">
                    <div className="panel-heading">
                      <div>
                        <h3>Kontrollo inventarin</h3>
                        <p>Te dhenat nga Moduli 3</p>
                      </div>
                      <span className="panel-icon">♡</span>
                    </div>

                    <label
                      className="field-label"
                      htmlFor="dashboard-blood-group"
                    >
                      Grupi i gjakut
                    </label>

                    <select
                      id="dashboard-blood-group"
                      value={grupiZgjedhur}
                      onChange={(e) =>
                        kerkoInventarin(e.target.value)
                      }
                    >
                      {GRUPET_E_GJAKUT.map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                    </select>

                    <div className="inventory-total">
                      <strong>
                        {loadingNjesite ? "..." : njesite.length}
                      </strong>
                      <span>njesi te disponueshme</span>
                    </div>

                    <button
                      className="primary-button full-button"
                      onClick={() => setFaqjaAktive("inventari")}
                    >
                      Hap inventarin
                    </button>
                  </article>
                </section>

                <section className="connection-note">
                  <div className="connection-symbol">↔</div>
                  <div>
                    <strong>
                      Moduli 1 i lidhur me Modulin 3
                    </strong>
                    <p>
                      Perzgjidh nje dhurues per te kerkuar njesite e
                      gjakut sipas grupit te tij.
                    </p>
                  </div>
                </section>
              </>
            )}

            {/* DASHBOARD I ADMINISTRATORIT */}
            {faqjaAktive === "dashboard" && eshteAdmin && (
              <>
                <section className="welcome-banner admin-banner">
                  <div>
                    <p className="eyebrow">
                      PANELI I ADMINISTRATORIT
                    </p>
                    <h1>Administrimi i BloodLink</h1>
                    <p>
                      Pasqyre e pergjithshme dhe mbikeqyrje e moduleve
                      te sistemit.
                    </p>
                  </div>
                  <div className="banner-heart">♛</div>
                </section>

                <section className="stats-grid">
                  <article className="stat-card">
                    <div className="stat-icon rose">♙</div>
                    <div>
                      <span>Gjithsej dhurues</span>
                      <strong>
                        {loadingDhuruesit ? "..." : dhuruesit.length}
                      </strong>
                      <small>
                        {numriDhuruesveDisponueshem} te disponueshem
                      </small>
                    </div>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon red">♡</div>
                    <div>
                      <span>Njesi ne inventarin e filtruar</span>
                      <strong>
                        {loadingNjesite ? "..." : njesite.length}
                      </strong>
                      <small>Grupi {grupiZgjedhur}</small>
                    </div>
                  </article>

                  <article className="stat-card">
                    <div className="stat-icon gold">▦</div>
                    <div>
                      <span>Module te perfshira</span>
                      <strong>2 / 3</strong>
                      <small>Dhuruesit dhe Inventari</small>
                    </div>
                  </article>
                </section>

                <section className="admin-overview-grid">
                  <article className="panel admin-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Gjendja e moduleve</h3>
                        <p>
                          Pasqyre e funksioneve te perfshira ne projekt
                        </p>
                      </div>
                      <span className="panel-icon">▦</span>
                    </div>

                    <div className="module-status-row">
                      <div>
                        <strong>Moduli 1 – Dhuruesit</strong>
                        <small>
                          Regjistrimi, lista dhe kerkimi i dhuruesve
                        </small>
                      </div>
                      <span className="status status-active">Aktiv</span>
                    </div>

                    <div className="module-status-row">
                      <div>
                        <strong>Moduli 2 – Kerkesat per Gjak</strong>
                        <small>Implementimi ende mungon</small>
                      </div>
                      <span className="status status-muted">
                        Ne pritje
                      </span>
                    </div>

                    <div className="module-status-row">
                      <div>
                        <strong>
                          Moduli 3 – Dhurimet dhe Inventari
                        </strong>
                        <small>
                          Regjistrimi i dhurimeve dhe kerkimi i njesive
                        </small>
                      </div>
                      <span className="status status-active">Aktiv</span>
                    </div>
                  </article>

                  <article className="panel admin-panel">
                    <div className="panel-heading">
                      <div>
                        <h3>Kontrolli i sistemit</h3>
                        <p>Qasja sipas roleve</p>
                      </div>
                      <span className="panel-icon">♛</span>
                    </div>

                    <div className="role-info">
                      <strong>ADMIN</strong>
                      <p>
                        Mbikeqyr sistemin dhe ka qasje ne modulet
                        operative.
                      </p>
                    </div>

                    <div className="role-info">
                      <strong>STAF MJEKESOR</strong>
                      <p>
                        Kryen operacionet e perditshme me dhuruesit dhe
                        inventarin.
                      </p>
                    </div>

                    <div className="role-info">
                      <strong>DHURUES</strong>
                      <p>
                        Ka qasje ne hapesiren personale te llogarise.
                      </p>
                    </div>

                    <p className="admin-note">
                      Menaxhimi i llogarive te stafit dhe ndryshimi i
                      roleve nuk jane te lidhura me backend-in aktual.
                    </p>
                  </article>
                </section>

                <section className="panel admin-actions-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Qasje e shpejte ne modulet operative</h3>
                      <p>
                        Administratori mund t'i kontrolloje te dhenat
                        operative.
                      </p>
                    </div>
                  </div>

                  <div className="admin-action-buttons">
                    <button
                      className="primary-button"
                      onClick={() => setFaqjaAktive("dhuruesit")}
                    >
                      Hap menaxhimin e dhuruesve
                    </button>

                    <button
                      className="outline-button"
                      onClick={() => setFaqjaAktive("inventari")}
                    >
                      Hap inventarin e gjakut
                    </button>

                    <button
                      className="outline-button"
                      onClick={() => setFaqjaAktive("dhurimet")}
                    >
                      Regjistro dhurim
                    </button>
                  </div>
                </section>
              </>
            )}

            {/* MENAXHIMI I DHURUESVE */}
            {faqjaAktive === "dhuruesit" && kaQasjeNeMenaxhim && (
              <section className="panel full-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Lista e dhuruesve</h3>
                    <p>
                      Regjistrimi dhe menaxhimi i dhuruesve – Moduli 1
                    </p>
                  </div>

                  <button
                    className="primary-button"
                    onClick={() =>
                      setFormaDhuruesit(!formaDhuruesit)
                    }
                  >
                    {formaDhuruesit
                      ? "Mbyll formen"
                      : "+ Regjistro dhurues"}
                  </button>
                </div>

                {formaDhuruesit && (
                  <form
                    className="donor-form"
                    onSubmit={regjistroDhuruesin}
                  >
                    <div className="form-grid">
                      <label>
                        Emri
                        <input
                          required
                          value={dhuruesiRi.emri}
                          onChange={(e) =>
                            setDhuruesiRi({
                              ...dhuruesiRi,
                              emri: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label>
                        Mbiemri
                        <input
                          required
                          value={dhuruesiRi.mbiemri}
                          onChange={(e) =>
                            setDhuruesiRi({
                              ...dhuruesiRi,
                              mbiemri: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label>
                        Email
                        <input
                          required
                          type="email"
                          value={dhuruesiRi.email}
                          onChange={(e) =>
                            setDhuruesiRi({
                              ...dhuruesiRi,
                              email: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label>
                        Telefoni
                        <input
                          value={dhuruesiRi.telefoni}
                          onChange={(e) =>
                            setDhuruesiRi({
                              ...dhuruesiRi,
                              telefoni: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label>
                        Grupi i gjakut
                        <select
                          value={dhuruesiRi.grupiGjakut}
                          onChange={(e) =>
                            setDhuruesiRi({
                              ...dhuruesiRi,
                              grupiGjakut: e.target.value,
                            })
                          }
                        >
                          {GRUPET_E_GJAKUT.map((g) => (
                            <option key={g}>{g}</option>
                          ))}
                        </select>
                      </label>

                      <label className="checkbox-label">
                        <input
                          type="checkbox"
                          checked={dhuruesiRi.disponueshem}
                          onChange={(e) =>
                            setDhuruesiRi({
                              ...dhuruesiRi,
                              disponueshem: e.target.checked,
                            })
                          }
                        />
                        I disponueshem
                      </label>
                    </div>

                    <button
                      className="primary-button"
                      disabled={savingDonor}
                    >
                      {savingDonor
                        ? "Duke ruajtur..."
                        : "Ruaj dhuruesin"}
                    </button>
                  </form>
                )}

                <div className="toolbar">
                  <input
                    className="search-input"
                    placeholder="Kerko sipas emrit, email-it ose grupit..."
                    value={kerkimiDhuruesve}
                    onChange={(e) =>
                      setKerkimiDhuruesve(e.target.value)
                    }
                  />

                  <button
                    className="outline-button"
                    onClick={ngarkoDhuruesit}
                  >
                    ↻ Rifresko
                  </button>
                </div>

                {loadingDhuruesit ? (
                  <p className="empty-state">Duke ngarkuar...</p>
                ) : dhuruesitEFiltruar.length === 0 ? (
                  <p className="empty-state">
                    Nuk u gjet asnje dhurues.
                  </p>
                ) : (
                  <div className="table-wrap">
                    <table>
                      <thead>
                        <tr>
                          <th>Emri dhe mbiemri</th>
                          <th>Email</th>
                          <th>Telefoni</th>
                          <th>Grupi</th>
                          <th>Statusi</th>
                          <th>Disponueshmeria</th>
                          <th>Veprimi</th>
                        </tr>
                      </thead>

                      <tbody>
                        {dhuruesitEFiltruar.map((d) => (
                          <tr key={d.id}>
                            <td>
                              <strong>
                                {d.emri} {d.mbiemri}
                              </strong>
                              <small>ID: {d.id}</small>
                            </td>

                            <td>{d.email || "-"}</td>
                            <td>{d.telefoni || "-"}</td>

                            <td>
                              <span className="blood-tag">
                                {d.grupiGjakut || "-"}
                              </span>
                            </td>

                            <td>
                              <span
                                className={`status ${
                                  d.statusi === "AKTIV"
                                    ? "status-active"
                                    : "status-muted"
                                }`}
                              >
                                {d.statusi || "-"}
                              </span>
                            </td>

                            <td>
                              <span
                                className={`status ${
                                  d.disponueshem
                                    ? "status-active"
                                    : "status-muted"
                                }`}
                              >
                                {d.disponueshem
                                  ? "I disponueshem"
                                  : "Jo i disponueshem"}
                              </span>
                            </td>

                            <td>
                              <button
                                className="small-action"
                                onClick={() => {
                                  setDhuruesiZgjedhur(d);
                                  kerkoInventarin(d.grupiGjakut);
                                  setFaqjaAktive("inventari");
                                }}
                              >
                                Shiko inventarin
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </section>
            )}

            {/* INVENTARI */}
            {faqjaAktive === "inventari" &&
              kaQasjeNeMenaxhim && (
                <section className="panel full-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Njesite e disponueshme te gjakut</h3>
                      <p>Menaxhimi i inventarit – Moduli 3</p>
                    </div>

                    <button
                      className="outline-button"
                      onClick={() => kerkoInventarin(grupiZgjedhur)}
                    >
                      ↻ Rifresko
                    </button>
                  </div>

                  {dhuruesiZgjedhur && (
                    <div className="selected-donor">
                      <div className="avatar">
                        {(dhuruesiZgjedhur.emri || "D").charAt(0)}
                      </div>

                      <div>
                        <strong>
                          {dhuruesiZgjedhur.emri}{" "}
                          {dhuruesiZgjedhur.mbiemri}
                        </strong>
                        <small>
                          Dhurues i perzgjedhur · Grupi{" "}
                          {dhuruesiZgjedhur.grupiGjakut}
                        </small>
                      </div>

                      <button
                        onClick={() => setDhuruesiZgjedhur(null)}
                      >
                        Hiq perzgjedhjen
                      </button>
                    </div>
                  )}

                  <div className="inventory-filter">
                    <label
                      className="field-label"
                      htmlFor="inventory-group"
                    >
                      Filtro sipas grupit te gjakut
                    </label>

                    <select
                      id="inventory-group"
                      value={grupiZgjedhur}
                      onChange={(e) =>
                        kerkoInventarin(e.target.value)
                      }
                    >
                      {GRUPET_E_GJAKUT.map((g) => (
                        <option key={g}>{g}</option>
                      ))}
                    </select>

                    <div className="inventory-summary">
                      <strong>
                        {loadingNjesite ? "..." : njesite.length}
                      </strong>
                      <span>
                        njesi · Sasia totale:{" "}
                        {sasiaTotale.toLocaleString("sq-AL")}
                      </span>
                    </div>
                  </div>

                  {loadingNjesite ? (
                    <p className="empty-state">
                      Duke kerkuar ne inventar...
                    </p>
                  ) : njesite.length === 0 ? (
                    <div className="empty-state empty-box">
                      <span>♡</span>
                      <strong>
                        Nuk ka njesi te disponueshme
                      </strong>
                      <p>
                        Nuk u gjeten njesi per grupin {grupiZgjedhur}.
                      </p>
                    </div>
                  ) : (
                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>Kodi i njesise</th>
                            <th>Grupi</th>
                            <th>Sasia</th>
                            <th>Data e shtimit</th>
                            <th>Data e skadimit</th>
                            <th>Statusi</th>
                          </tr>
                        </thead>

                        <tbody>
                          {njesite.map((n) => (
                            <tr key={n.njesiaID}>
                              <td>
                                <strong>
                                  {n.kodiNjesise ||
                                    `NJ-${n.njesiaID}`}
                                </strong>
                              </td>

                              <td>
                                <span className="blood-tag">
                                  {n.grupiGjakut}
                                </span>
                              </td>

                              <td>
                                {Number(n.sasia).toLocaleString(
                                  "sq-AL"
                                )}
                              </td>

                              <td>{n.dataShtimit || "-"}</td>
                              <td>{n.dataSkadimit || "-"}</td>

                              <td>
                                <span
                                  className={`status ${
                                    n.statusi === "Disponueshme"
                                      ? "status-active"
                                      : "status-muted"
                                  }`}
                                >
                                  {n.statusi || "-"}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              )}

            {/* REGJISTRIMI I DHURIMIT */}
            {faqjaAktive === "dhurimet" &&
              kaQasjeNeMenaxhim && (
                <section className="panel full-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Regjistrimi i dhurimit</h3>
                      <p>
                        Regjistro nje dhurim te ri – Moduli 3
                      </p>
                    </div>
                    <span className="panel-icon">🩸</span>
                  </div>

                  <form
                    className="donor-form"
                    onSubmit={regjistroDhurimin}
                  >
                    <div className="form-grid">
                      <label>
                        Data e dhurimit
                        <input
                          type="date"
                          required
                          max={dataSotme()}
                          value={formaDhurimit.dataDhurimit}
                          onChange={(e) =>
                            setFormaDhurimit({
                              ...formaDhurimit,
                              dataDhurimit: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label>
                        Sasia
                        <input
                          type="number"
                          required
                          min="0.01"
                          step="any"
                          placeholder="Shkruaj sasine"
                          value={formaDhurimit.sasia}
                          onChange={(e) =>
                            setFormaDhurimit({
                              ...formaDhurimit,
                              sasia: e.target.value,
                            })
                          }
                        />
                      </label>

                      <label>
                        Grupi i gjakut
                        <select
                          required
                          value={formaDhurimit.grupiGjakut}
                          onChange={(e) =>
                            setFormaDhurimit({
                              ...formaDhurimit,
                              grupiGjakut: e.target.value,
                            })
                          }
                        >
                          {GRUPET_E_GJAKUT.map((g) => (
                            <option key={g}>{g}</option>
                          ))}
                        </select>
                      </label>

                      <label>
                        Rezultati i kontrollit
                        <select
                          required
                          value={
                            formaDhurimit.rezultatiKontrollit
                          }
                          onChange={(e) =>
                            setFormaDhurimit({
                              ...formaDhurimit,
                              rezultatiKontrollit: e.target.value,
                            })
                          }
                        >
                          <option value="Negativ">Negativ</option>
                          <option value="Pozitiv">Pozitiv</option>
                        </select>
                      </label>
                    </div>

                    <button
                      className="primary-button"
                      type="submit"
                      disabled={savingDonation}
                    >
                      {savingDonation
                        ? "Duke regjistruar..."
                        : "Regjistro dhurimin"}
                    </button>
                  </form>

                  <p className="admin-note">
                    Shenim: regjistrimi dergohet te endpoint-i ekzistues
                    i dhurimeve. Modeli aktual nuk e lidh dhurimin me
                    nje dhurues konkret.
                  </p>
                </section>
              )}

            <footer className="page-footer">
              BloodLink · Bashkohemi per te shpetuar jete.
            </footer>
          </div>
        </main>
      </div>
    );
  }

  // LOGIN / REGISTER
  return (
    <div className="auth-page">
      <header className="auth-header">
        <div className="brand">
          <span className="brand-mark">♥</span>
          <span>
            Blood<strong>Link</strong>
          </span>
        </div>

        <span>Connecting lives through blood donation</span>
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
            Bashkohu me BloodLink dhe kontribuo ne shpetimin e jetes
            se njerezve.
          </p>

          <div className="auth-highlight">
            ♥ <span>Çdo dhurim mund te beje ndryshimin.</span>
          </div>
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
              : "Regjistrohu per te perdorur BloodLink."}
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
