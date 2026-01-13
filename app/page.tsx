"use client";

import { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMember = async () => {
    if (!query) return;

    setLoading(true);
    setError("");
    setMember(null);

    try {
      const res = await fetch(`/api/test/search?q=${query}`);
      const data = await res.json();

      if (!data.success) {
        setError("Member not found");
      } else {
        setMember(data.member);
      }
    } catch (err) {
      setError("Server error");
    }

    setLoading(false);
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Find Your Gym Member</h1>

        <input
          style={styles.input}
          placeholder="Enter Mobile, Name, Email or Member ID"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button style={styles.button} onClick={searchMember}>
          {loading ? "Searching..." : "Search"}
        </button>

        {error && <p style={styles.error}>{error}</p>}

        {member && (
          <div style={styles.result}>
            <p><b>Name:</b> {member.name}</p>
            <p><b>Member ID:</b> {member.memberId}</p>
            <p><b>Mobile:</b> {member.mobile}</p>
            <p><b>Email:</b> {member.email}</p>
            <p><b>Plan:</b> {member.plan}</p>
            <p><b>Status:</b> {member.status}</p>
            <p><b>Join Date:</b> {member.joinDate}</p>
          </div>
        )}
      </div>
    </div>
  );
}

const styles: any = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg,#020617,#0f172a)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    background: "#020617",
    padding: "40px",
    borderRadius: "12px",
    width: "400px",
    textAlign: "center",
    boxShadow: "0 0 40px rgba(0,0,0,0.7)",
  },
  heading: {
    color: "white",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #22c55e",
    background: "#020617",
    color: "white",
    fontSize: "16px",
    outline: "none",
  },
  button: {
    width: "100%",
    marginTop: "15px",
    padding: "12px",
    background: "#22c55e",
    border: "none",
    borderRadius: "8px",
    color: "black",
    fontWeight: "bold",
    cursor: "pointer",
  },
  error: {
    color: "red",
    marginTop: "10px",
  },
  result: {
    marginTop: "20px",
    textAlign: "left",
    color: "white",
    background: "#020617",
    padding: "15px",
    borderRadius: "8px",
    border: "1px solid #22c55e",
  },
};
