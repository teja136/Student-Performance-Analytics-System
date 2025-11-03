import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function StudentDashboard() {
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
						<h2 className="title">Student Dashboard</h2>
						<div>
							<span className="badge">{user?.email}</span>
							<button className="logout" onClick={handleLogout} style={{ marginLeft: 12 }}>Logout</button>
						</div>
					</div>
					<p className="subtitle">View reports, track progress, identify areas for improvement.</p>
					<div className="card-inner">
						<p className="helper">Recent assessments (sample)</p>
						<table className="table">
							<thead>
								<tr><th>Subject</th><th>Score</th><th>Status</th></tr>
							</thead>
							<tbody>
								<tr><td>Mathematics</td><td>82%</td><td>On track</td></tr>
								<tr><td>Physics</td><td>68%</td><td>Needs practice</td></tr>
								<tr><td>English</td><td>90%</td><td>Excellent</td></tr>
							</tbody>
						</table>
					</div>
				</section>
			</div>
		</div>
	);
}


