import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import Header from '../components/Header'
import ServiceCard from '../components/ServiceCard'

function Homepage() {
  const [balance] = useState(12500.50)
  const navigate = useNavigate()

  const services = [
    { icon: '📱', title: 'Mobile Recharge' },
    { icon: '💳', title: 'Credit Card' },
    { icon: '💡', title: 'Electricity' },
    { icon: '🚰', title: 'Water Bill' },
    { icon: '📺', title: 'DTH Recharge' },
    { icon: '🎫', title: 'Train Tickets' },
    { icon: '✈️', title: 'Flight Tickets' },
    { icon: '🎬', title: 'Movies' },
    { icon: '🏦', title: 'Bank Transfer' },
    { icon: '💰', title: 'Insurance' },
    { icon: '🛒', title: 'Shopping' },
    { icon: '🎁', title: 'Gift Card' },
  ]

  const quickActions = [
    { icon: '💸', title: 'Send Money', color: 'bg-blue-500' },
    { icon: '📥', title: 'Request Money', color: 'bg-green-500' },
    { icon: '📊', title: 'Transactions', color: 'bg-purple-500' },
    { icon: '🎯', title: 'Offers', color: 'bg-orange-500' },
  ]

  const offers = [
    { title: 'Get 10% Cashback', desc: 'On mobile recharge above ₹100', color: 'bg-gradient-to-r from-pink-500 to-rose-500' },
    { title: 'Flat ₹50 Off', desc: 'On electricity bill payment', color: 'bg-gradient-to-r from-blue-500 to-cyan-500' },
    { title: 'Win ₹10,000', desc: 'Refer & Earn rewards', color: 'bg-gradient-to-r from-purple-500 to-indigo-500' },
  ]

  const handleServiceClick = (service) => {
    navigate('/payment', { state: { service: service.title } })
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header userName="Krish" balance={balance} />

      <div className="px-4 mt-6">
        {/* Quick Actions */}
        <div className="grid grid-cols-4 gap-3 mb-6">
          {quickActions.map((action, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => handleServiceClick(action)}
              className={`${action.color} text-white rounded-xl p-4 cursor-pointer shadow-lg flex flex-col items-center justify-center`}
            >
              <div className="text-2xl mb-1">{action.icon}</div>
              <p className="text-xs font-medium text-center">{action.title}</p>
            </motion.div>
          ))}
        </div>

        {/* Services Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="text-lg font-bold text-gray-800 mb-3">Recharge & Bill Payments</h3>
          <div className="grid grid-cols-4 gap-3 mb-6">
            {services.map((service, idx) => (
              <ServiceCard
                key={idx}
                icon={service.icon}
                title={service.title}
                onClick={() => handleServiceClick(service)}
              />
            ))}
          </div>
        </motion.div>

        {/* Offers Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-bold text-gray-800 mb-3">Special Offers</h3>
          <div className="space-y-3">
            {offers.map((offer, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02, x: 5 }}
                className={`${offer.color} text-white rounded-xl p-4 shadow-lg cursor-pointer`}
              >
                <h4 className="font-bold text-lg mb-1">{offer.title}</h4>
                <p className="text-sm opacity-90">{offer.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Promotional Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-xl p-6 text-white shadow-lg"
        >
          <h3 className="font-bold text-xl mb-2">🎉 Festival Sale!</h3>
          <p className="text-sm opacity-90">Get up to 50% cashback on all transactions</p>
          <button className="mt-3 bg-white text-orange-500 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">
            Explore Now
          </button>
        </motion.div>
      </div>
    </div>
  )
}

export default Homepage


