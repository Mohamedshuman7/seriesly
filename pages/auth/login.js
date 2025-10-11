import { useState } from "react";
import { useRouter } from "next/router";
import { signIn } from "next-auth/react";
import styles from "./login.module.css";

export default function Login() {
  const router = useRouter();
  const [formData, setFormData] = useState({ username: "", password: "" });
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    // Use NextAuth signIn with credentials provider
    const res = await signIn("credentials", {
      redirect: false, // Prevent automatic redirect
      username: formData.username,
      password: formData.password,
    });

    if (res.error) {
      setError(res.error);
    } else {
      router.push("/"); // Redirect to homepage on successful login
    }

    setLoading(false);
  };

  return (
    <div className={styles.container}>
      <h1>Login</h1>
      {error && <p className={styles.error}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <input
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          name="password"
          type="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Logging in..." : "Login"}
        </button>
      </form>
    </div>
  );
}
