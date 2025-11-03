import { Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider, useAuth } from './auth/AuthContext.jsx';
import Login from './pages/Login.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';

function ProtectedRoute({ children, allowed }) {
	const { user } = useAuth();
	if (!user) return <Navigate to="/login" replace />;
	if (allowed && !allowed.includes(user.role)) return <Navigate to="/login" replace />;
	return children;
}

export default function App() {
	return (
		<AuthProvider>
			<Routes>
				<Route path="/" element={<Navigate to="/login" replace />} />
				<Route path="/login" element={<Login />} />
				<Route
					path="/admin"
					element={
						<ProtectedRoute allowed={["admin"]}>
							<AdminDashboard />
						</ProtectedRoute>
					}
				/>
				<Route
					path="/student"
					element={
						<ProtectedRoute allowed={["student"]}>
							<StudentDashboard />
						</ProtectedRoute>
					}
				/>
				<Route path="*" element={<Navigate to="/login" replace />} />
			</Routes>
		</AuthProvider>
	);
}


