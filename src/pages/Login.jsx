import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function Login() {
	const { user, login } = useAuth();
	const navigate = useNavigate();
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [role, setRole] = useState('student');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (user?.role === 'admin') navigate('/admin', { replace: true });
		else if (user?.role === 'student') navigate('/student', { replace: true });
	}, [user, navigate]);

	async function handleSubmit(e) {
		e.preventDefault();
		setError('');
		setLoading(true);
		try {
			const u = await login({ email: email.trim(), password, role });
			if (u.role === 'admin') navigate('/admin', { replace: true });
			else navigate('/student', { replace: true });
		} catch (err) {
			setError(err.message || 'Login failed');
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="container">
			<div className="card">
				<section className="panel alt">
					<div>
						<div className="brand">
							<div className="brand-badge" /> Student Analytics
						</div>
						<h1 className="title">Welcome back</h1>
						<p className="subtitle">Sign in to manage and view performance insights.</p>
					</div>
					<div className="card-inner">
						<p className="helper">Demo accounts</p>
						<table className="table">
							<thead>
								<tr><th>Role</th><th>Email</th><th>Password</th></tr>
							</thead>
							<tbody>
								<tr><td>Admin (Teacher)</td><td>teacher@example.com</td><td>password123</td></tr>
								<tr><td>Student</td><td>student@example.com</td><td>password123</td></tr>
							</tbody>
						</table>
					</div>
				</section>
				<section className="panel">
					<form onSubmit={handleSubmit}>
						<h2 className="title">Login</h2>
						<p className="subtitle">Use your email, password and pick a role.</p>
						<div className="field">
							<label htmlFor="email">Email</label>
							<input id="email" className="input" type="email" placeholder="you@example.com" value={email} onChange={(e)=>setEmail(e.target.value)} autoComplete="username" />
						</div>
						<div className="row">
							<div className="field">
								<label htmlFor="password">Password</label>
								<input id="password" className="input" type="password" placeholder="••••••••" value={password} onChange={(e)=>setPassword(e.target.value)} autoComplete="current-password" />
							</div>
							<div className="field">
								<label htmlFor="role">Role</label>
								<select id="role" className="select" value={role} onChange={(e)=>setRole(e.target.value)}>
									<option value="student">Student</option>
									<option value="admin">Admin (Teacher)</option>
								</select>
							</div>
						</div>

						{error && <div className="error">{error}</div>}

						<button className="btn" disabled={loading}>
							{loading ? 'Signing in…' : 'Sign in'}
						</button>
						<p className="helper">By continuing, you agree to the terms of service.</p>
					</form>
				</section>
			</div>
		</div>
	);
}


