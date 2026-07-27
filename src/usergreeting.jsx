import { useState } from "react";

function UserGreeting({ isloggedIn, username }) {
  const pass = '1234';
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (isloggedIn) {
    return (
      <>
        {!submitted ? (
          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button onClick={() => setSubmitted(true)}>Login</button>
          </div>
        ) : (
          <div>
           {password === pass ? (
  <>
    <h2>Login successful</h2>
    <h1>Welcome {username}</h1>
  </>
) : (
  <h2>Incorrect password</h2>
)}
          </div>
        )}

      </>
    );
  }
}

export default UserGreeting;