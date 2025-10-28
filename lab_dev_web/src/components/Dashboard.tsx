import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const Dashboard = () => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="centered">
      <div className="card">
        <h2 className="title">Bem-vindo, {user}!</h2>
        <p>Esta é uma área protegida.</p>
        <button className="btn outline" onClick={handleLogout}>Sair</button>
      </div>
    </div>
  )
}

export default Dashboard
