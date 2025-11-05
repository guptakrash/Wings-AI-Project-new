import { useNavigate } from 'react-router-dom'

function Header({ userName, balance }) {
  const navigate = useNavigate()

  return (
    <div className="bg-gradient-to-r from-paytm-blue to-paytm-dark text-white p-4 rounded-b-3xl shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm opacity-90">Hello,</p>
          <h2 className="text-xl font-bold">{userName || 'User'}</h2>
        </div>
        <div className="flex items-center space-x-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition">
            🔔
          </button>
          <button 
            onClick={() => navigate('/')}
            className="p-2 hover:bg-white/10 rounded-full transition"
          >
            ⚙️
          </button>
        </div>
      </div>
      
      <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
        <p className="text-sm opacity-90 mb-1">Paytm Wallet Balance</p>
        <div className="flex items-baseline">
          <span className="text-2xl font-bold">₹{balance?.toLocaleString('en-IN') || '0'}</span>
          <button className="ml-4 text-sm bg-white/20 px-3 py-1 rounded-full hover:bg-white/30 transition">
            Add Money
          </button>
        </div>
      </div>
    </div>
  )
}

export default Header


