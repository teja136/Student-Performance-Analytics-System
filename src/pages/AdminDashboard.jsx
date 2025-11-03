import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function AdminDashboard() {
	const { user, logout } = useAuth();
	const navigate = useNavigate();

	function handleLogout() {
		logout();
		navigate('/login', { replace: true });
	}

	return (
		<div className="container">
			<div className="card" style={{ gridTemplateColumns: '1fr' }}>
				<section className="panel">
					<div className="dash-header">
						<h2 className="title">Teacher Dashboard</h2>
						<div>
							<span className="badge">{user?.email}</span>
							<button className="logout" onClick={handleLogout} style={{ marginLeft: 12 }}>Logout</button>
						</div>
					</div>
					<p className="subtitle">Input and analyze student performance data, generate reports.</p>
					<div className="card-inner">
						<p className="helper">Quick overview (sample)</p>
						<table className="table">
							<thead>
								<tr><th>Class</th><th>Avg Score</th><th>At-Risk</th><th>Trend</th></tr>
							</thead>
							<tbody>
								<tr><td>Grade 10 - Math</td><td>78%</td><td>6</td><td>▲ improving</td></tr>
								<tr><td>Grade 11 - Physics</td><td>72%</td><td>8</td><td>▬ stable</td></tr>
								<tr><td>Grade 9 - English</td><td>84%</td><td>3</td><td>▲ improving</td></tr>
							</tbody>
						</table>
					</div>
				</section>
			</div>
		</div>
	);
}


