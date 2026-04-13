import { useState } from 'react';

function AuthForm({ mode, onSubmit, onSwitchMode }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const isSignup = mode === 'signup';

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = isSignup
      ? { name: name.trim(), email: email.trim(), password }
      : { email: email.trim(), password };

    await onSubmit(payload);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>{isSignup ? 'Create Account' : 'Login'}</h2>

      {isSignup && (
        <input
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      )}

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        minLength={6}
        required
      />

      <div className="row">
        <button type="submit">{isSignup ? 'Sign Up' : 'Login'}</button>
        <button type="button" className="secondary" onClick={onSwitchMode}>
          {isSignup ? 'Have an account? Login' : 'No account? Sign Up'}
        </button>
      </div>
    </form>
  );
}

export default AuthForm;
