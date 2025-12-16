import "../styles/ssh-form.css";

export default function SSHForm({ onSubmit }) {
  const data = {};

  return (
    <div className="page">
      <div className="form-card">
        <div className="window-bar">
          <span className="dot red" />
          <span className="dot yellow" />
          <span className="dot green" />
        </div>

        <label>Host</label>
        <input onChange={(e) => (data.host = e.target.value)} />

        <label>Username</label>
        <input onChange={(e) => (data.username = e.target.value)} />

        <label>Password</label>
        <input
          type="password"
          onChange={(e) => (data.password = e.target.value)}
        />

        <button onClick={() => onSubmit(data)}>Connect →</button>
      </div>
    </div>
  );
}
