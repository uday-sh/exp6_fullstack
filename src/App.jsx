import { useMemo, useState } from "react";

const emptyProfile = {
  name: "",
  email: "",
  role: "Student",
  experience: "0-1 year",
  topic: "React",
  goal: "",
};

const emailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.(com|in|[A-Za-z]{2,})$/;
const specialCharacterPattern = /[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/;

function validateEmail(value) {
  if (!value.trim()) return "Email is required.";
  if (!emailPattern.test(value)) return "Use an email with @ and a valid domain.";
  return "";
}

function validatePassword(value) {
  if (!value) return "Password is required.";
  if (!/^[A-Z]/.test(value)) return "Start with a capital letter.";
  if (!/\d/.test(value)) return "Include at least one number.";
  if (!specialCharacterPattern.test(value)) return "Include one special character.";
  if (value.length < 5) return "Use at least 5 characters.";
  return "";
}

export default function App() {
  const [tab, setTab] = useState("intake");
  const [profile, setProfile] = useState(emptyProfile);
  const [entries, setEntries] = useState([]);
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [touched, setTouched] = useState({ email: false, password: false });
  const [notice, setNotice] = useState("");

  const completion = useMemo(() => {
    const values = [profile.name, profile.email, profile.role, profile.goal];
    return Math.round((values.filter(Boolean).length / values.length) * 100);
  }, [profile]);

  const emailError = useMemo(
    () => validateEmail(credentials.email),
    [credentials.email]
  );
  const passwordError = useMemo(
    () => validatePassword(credentials.password),
    [credentials.password]
  );
  const credentialsValid = !emailError && !passwordError;

  function updateProfile(event) {
    const { name, value } = event.target;
    setProfile((current) => ({ ...current, [name]: value }));
  }

  function submitProfile(event) {
    event.preventDefault();
    if (!profile.name || !profile.email || !profile.goal) return;
    setEntries((current) => [
      { ...profile, id: crypto.randomUUID() },
      ...current,
    ]);
    setProfile(emptyProfile);
    setNotice("Profile saved.");
    window.setTimeout(() => setNotice(""), 1600);
  }

  function updateCredentials(event) {
    const { name, value } = event.target;
    setCredentials((current) => ({ ...current, [name]: value }));
  }

  function submitCredentials(event) {
    event.preventDefault();
    setTouched({ email: true, password: true });
    if (!credentialsValid) return;
    setNotice("Validation passed.");
    window.setTimeout(() => setNotice(""), 1600);
  }

  const emailClass = touched.email ? (emailError ? "is-invalid" : "is-valid") : "";
  const passwordClass = touched.password
    ? passwordError
      ? "is-invalid"
      : "is-valid"
    : "";

  return (
    <main className="page-shell">
      <section className="workspace">
        <aside className="side-panel">
          <div className="lab-badge">EXP6</div>
          <h1>React Forms & Validation</h1>
          <div className="tab-list" role="tablist" aria-label="Experiment views">
            <button
              className={tab === "intake" ? "active" : ""}
              onClick={() => setTab("intake")}
              type="button"
            >
              Controlled form
            </button>
            <button
              className={tab === "validation" ? "active" : ""}
              onClick={() => setTab("validation")}
              type="button"
            >
              Validation
            </button>
          </div>
          <div className="progress-panel">
            <span>Intake completion</span>
            <strong>{completion}%</strong>
            <div className="meter">
              <span style={{ width: `${completion}%` }} />
            </div>
          </div>
          {notice && <div className="notice">{notice}</div>}
        </aside>

        <section className="main-panel">
          {tab === "intake" ? (
            <div className="view-grid">
              <form className="form-card" onSubmit={submitProfile}>
                <div className="field-grid">
                  <label>
                    Full name
                    <input
                      name="name"
                      value={profile.name}
                      onChange={updateProfile}
                      placeholder="Maya Iyer"
                      required
                    />
                  </label>
                  <label>
                    Email
                    <input
                      name="email"
                      type="email"
                      value={profile.email}
                      onChange={updateProfile}
                      placeholder="maya@example.com"
                      required
                    />
                  </label>
                  <label>
                    Role
                    <select name="role" value={profile.role} onChange={updateProfile}>
                      <option>Student</option>
                      <option>Frontend Developer</option>
                      <option>UI Designer</option>
                      <option>Project Lead</option>
                    </select>
                  </label>
                  <label>
                    Experience
                    <select
                      name="experience"
                      value={profile.experience}
                      onChange={updateProfile}
                    >
                      <option>0-1 year</option>
                      <option>2-3 years</option>
                      <option>4-6 years</option>
                      <option>7+ years</option>
                    </select>
                  </label>
                  <label>
                    Topic
                    <select name="topic" value={profile.topic} onChange={updateProfile}>
                      <option>React</option>
                      <option>Routing</option>
                      <option>Forms</option>
                      <option>Testing</option>
                    </select>
                  </label>
                  <label className="wide-field">
                    Learning goal
                    <textarea
                      name="goal"
                      value={profile.goal}
                      onChange={updateProfile}
                      placeholder="Build cleaner forms with reliable state."
                      required
                    />
                  </label>
                </div>
                <button className="primary-action" type="submit">
                  Save profile
                </button>
              </form>

              <div className="preview-card">
                <h2>Live Preview</h2>
                <dl>
                  <div>
                    <dt>Name</dt>
                    <dd>{profile.name || "Not entered"}</dd>
                  </div>
                  <div>
                    <dt>Email</dt>
                    <dd>{profile.email || "Not entered"}</dd>
                  </div>
                  <div>
                    <dt>Role</dt>
                    <dd>{profile.role}</dd>
                  </div>
                  <div>
                    <dt>Experience</dt>
                    <dd>{profile.experience}</dd>
                  </div>
                  <div>
                    <dt>Topic</dt>
                    <dd>{profile.topic}</dd>
                  </div>
                  <div>
                    <dt>Goal</dt>
                    <dd>{profile.goal || "Not entered"}</dd>
                  </div>
                </dl>
              </div>

              <div className="saved-list">
                <h2>Saved Entries</h2>
                {entries.length === 0 ? (
                  <p>No saved entries yet.</p>
                ) : (
                  <div className="entry-grid">
                    {entries.map((entry) => (
                      <article key={entry.id} className="entry-card">
                        <strong>{entry.name}</strong>
                        <span>{entry.email}</span>
                        <small>
                          {entry.role} - {entry.topic}
                        </small>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <form className="validation-card" onSubmit={submitCredentials} noValidate>
              <h2>Email & Password Validation</h2>
              <label>
                Email
                <input
                  className={`form-control ${emailClass}`}
                  name="email"
                  type="email"
                  value={credentials.email}
                  onBlur={() =>
                    setTouched((current) => ({ ...current, email: true }))
                  }
                  onChange={updateCredentials}
                  placeholder="learner@example.in"
                  aria-invalid={Boolean(emailError)}
                />
                {touched.email && emailError ? (
                  <span className="invalid-feedback d-block">{emailError}</span>
                ) : (
                  <span className="form-text">Supports .com, .in, and country TLDs.</span>
                )}
              </label>
              <label>
                Password
                <input
                  className={`form-control ${passwordClass}`}
                  name="password"
                  type="password"
                  value={credentials.password}
                  onBlur={() =>
                    setTouched((current) => ({ ...current, password: true }))
                  }
                  onChange={updateCredentials}
                  placeholder="React@1"
                  aria-invalid={Boolean(passwordError)}
                />
                {touched.password && passwordError ? (
                  <span className="invalid-feedback d-block">{passwordError}</span>
                ) : (
                  <span className="form-text">
                    Capital first letter, number, special character, 5+ chars.
                  </span>
                )}
              </label>
              <button className="primary-action" type="submit">
                Validate
              </button>
            </form>
          )}
        </section>
      </section>
    </main>
  );
}
