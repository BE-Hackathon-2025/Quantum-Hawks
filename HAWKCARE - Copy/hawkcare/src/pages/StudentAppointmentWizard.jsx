import { useState } from "react";
import "../styles/hawkcare-auth.css";
import HawkcareLogo from "../shared/HawkcareLogo"; // remove if you didn't add the logo
import { useNavigate } from "react-router-dom";

export default function StudentAppointmentWizard({ onSubmit }) {
  const [form, setForm] = useState({
    painLocation: "",
    duration: "",
    fever: "",               // "yes" | "no"
    allergies: "",
    medHistory: "",          // "yes" | "no"
    medHistoryDetails: "",   // required if medHistory === "yes"
  });

  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1); // 1 forward, -1 back
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const navigate = useNavigate();


  const update = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  // ---- Steps config (5 questions + Review) ----
  const steps = [
    {
      id: "painLocation",
      label: "Where is the pain located?",
      render: () => (
        <input
          className="input"
          type="text"
          placeholder="e.g., lower back, right knee, head"
          value={form.painLocation}
          onChange={(e) => update("painLocation", e.target.value)}
          autoFocus
        />
      ),
      validate: () => (form.painLocation.trim() ? "" : "Required"),
    },
    {
      id: "duration",
      label: "How long has the pain been going on?",
      render: () => (
        <input
          className="input"
          type="text"
          placeholder="e.g., 2 days, 3 weeks, since this morning"
          value={form.duration}
          onChange={(e) => update("duration", e.target.value)}
          autoFocus
        />
      ),
      validate: () => (form.duration.trim() ? "" : "Required"),
    },
    {
      id: "fever",
      label: "Do you have a fever?",
      render: () => (
        <div className="stack">
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              className={`btn ${form.fever === "yes" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => update("fever", "yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`btn ${form.fever === "no" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => update("fever", "no")}
            >
              No
            </button>
          </div>
        </div>
      ),
      validate: () => (form.fever ? "" : "Required"),
    },
    {
      id: "allergies",
      label: "Do you have any allergies?",
      helper: 'List them (e.g., "penicillin, peanuts") or type "none".',
      render: () => (
        <input
          className="input"
          type="text"
          placeholder='e.g., "none" or "peanuts, latex"'
          value={form.allergies}
          onChange={(e) => update("allergies", e.target.value)}
          autoFocus
        />
      ),
      validate: () => (form.allergies.trim() ? "" : "Required"),
    },
    {
      id: "medHistory",
      label: "Any medical history in the past?",
      helper: "Choose Yes or No. If Yes, please describe.",
      render: () => (
        <div className="stack">
          <div style={{ display: "flex", gap: 10 }}>
            <button
              type="button"
              className={`btn ${form.medHistory === "yes" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => update("medHistory", "yes")}
            >
              Yes
            </button>
            <button
              type="button"
              className={`btn ${form.medHistory === "no" ? "btn-primary" : "btn-ghost"}`}
              onClick={() => update("medHistory", "no")}
            >
              No
            </button>
          </div>

          {form.medHistory === "yes" && (
            <textarea
              className="input"
              rows={4}
              placeholder="Please list your medical history or conditions…"
              value={form.medHistoryDetails}
              onChange={(e) => update("medHistoryDetails", e.target.value)}
            />
          )}
        </div>
      ),
      validate: () => {
        if (!form.medHistory) return "Required";
        if (form.medHistory === "yes" && !form.medHistoryDetails.trim()) {
          return "Please describe your medical history.";
        }
        return "";
      },
    },
    {
      id: "review",
      label: "Review your responses",
      render: () => (
        <div className="review-card">
          <div className="review-grid">
            <div className="review-item">
              <dt>Pain location</dt>
              <dd>{form.painLocation || "—"}</dd>
            </div>

            <div className="review-item">
              <dt>Duration</dt>
              <dd>{form.duration || "—"}</dd>
            </div>

            <div className="review-item">
              <dt>Fever</dt>
              <dd>
                {form.fever ? (
                  <span className={`badge ${form.fever === "yes" ? "badge-yes" : "badge-no"}`}>
                    {form.fever === "yes" ? "Yes" : "No"}
                  </span>
                ) : "—"}
              </dd>
            </div>

            <div className="review-item">
              <dt>Allergies</dt>
              <dd>{form.allergies || "—"}</dd>
            </div>

            <div className="review-item review-item--wide">
              <dt>Medical history</dt>
              <dd>
                {form.medHistory ? (
                  <>
                    <span className={`badge ${form.medHistory === "yes" ? "badge-yes" : "badge-no"}`}>
                      {form.medHistory === "yes" ? "Yes" : "No"}
                    </span>
                    {form.medHistory === "yes" && (
                      <>
                        <br />
                        <span>{form.medHistoryDetails || "—"}</span>
                      </>
                    )}
                  </>
                ) : "—"}
              </dd>
            </div>
          </div>
          <p className="footnote" style={{ marginTop: 12 }}>
            If everything looks good, submit below.
          </p>
        </div>
      ),
      validate: () => "",
    },
  ];

  const cur = steps[step];

  const validateStep = () => {
    const msg = cur.validate ? cur.validate() : "";
    setErrors(msg ? { [cur.id]: msg } : {});
    return !msg;
  };

  const goNext = () => {
    if (step >= steps.length - 1) return;
    if (!validateStep()) return;
    setDir(1);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    if (step <= 0) return;
    setDir(-1);
    setStep((s) => s - 1);
  };

  const submit = async (e) => {
  e.preventDefault();

  const payload = {
    ...form,
    submittedAt: new Date().toISOString(),
  };

  
  navigate("/student/appointment/schedule", { state: { form: payload } });
};

  // ---- Normal wizard render ----
  return (
    <div className="auth-page">
      <form className="auth-card wizard" onSubmit={submit} noValidate>
        <div className="brand-row">
          <HawkcareLogo size={40} />
          <h3 className="brand-name">HAWKCARE</h3>
        </div>

        {/* Progress */}
        <div className="wizard-progress">
          <div className="wizard-track">
            <div
              className="wizard-bar"
              style={{ width: `${((step + 1) / steps.length) * 100}%` }}
            />
          </div>
          <span className="wizard-count">
            {step + 1} / {steps.length}
          </span>
        </div>

        {/* Step content */}
        <div key={cur.id} className={`wizard-step ${dir === 1 ? "enter-right" : "enter-left"}`}>
          <h2 className="auth-title" style={{ marginBottom: 8 }}>
            {cur.label}
          </h2>
          {cur.helper && <p className="auth-subtitle" style={{ marginTop: 0 }}>{cur.helper}</p>}

          <div className="stack">
            {cur.render()}
            {errors[cur.id] && (
              <div style={{ color: "#b91c1c", fontSize: 12 }}>{errors[cur.id]}</div>
            )}
          </div>
        </div>

        {/* Controls */}
        <div className="wizard-actions">
          <button
            type="button"
            className="btn btn-ghost"
            onClick={goBack}
            disabled={step === 0}
          >
            Back
          </button>

          {step < steps.length - 1 ? (
            <button type="button" className="btn btn-primary" onClick={goNext}>
              Continue
            </button>
          ) : (
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
