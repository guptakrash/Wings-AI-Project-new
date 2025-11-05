import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

function Payment() {
  const navigate = useNavigate()
  const location = useLocation()
  const serviceName = location.state?.service || 'Payment'
  
  const [amount, setAmount] = useState('')
  const [paymentMethod, setPaymentMethod] = useState('wallet')
  const [showSuccess, setShowSuccess] = useState(false)
  const [showFailure, setShowFailure] = useState(false)

  const quickAmounts = [100, 250, 500, 1000, 2000, 5000]

  const paymentMethods = [
    { id: 'wallet', name: 'Paytm Wallet', icon: '💰' },
    { id: 'upi', name: 'UPI', icon: '📱' },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳' },
    { id: 'netbanking', name: 'Net Banking', icon: '🏦' },
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    if (amount && parseFloat(amount) > 0) {
      // Simulate payment - randomly show success or failure
      const isSuccess = Math.random() > 0.3
      if (isSuccess) {
        setShowSuccess(true)
      } else {
        setShowFailure(true)
      }
    }
  }

  const handleCloseModal = () => {
    setShowSuccess(false)
    setShowFailure(false)
    if (showSuccess) {
      navigate('/home')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-paytm-blue to-paytm-dark text-white p-4">
        <div className="flex items-center">
          <button
            onClick={() => navigate('/home')}
            className="mr-4 p-2 hover:bg-white/10 rounded-full transition"
          >
            ←
          </button>
          <h1 className="text-xl font-bold">{serviceName}</h1>
        </div>
      </div>

      <div className="max-w-md mx-auto p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-lg p-6 mt-4"
        >
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Enter Amount</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Amount Input */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500 text-xl">
                  ₹
                </span>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0"
                  min="1"
                  step="0.01"
                  className="w-full pl-10 pr-4 py-4 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-paytm-blue focus:border-transparent outline-none text-2xl font-bold"
                  required
                />
              </div>
            </div>

            {/* Quick Amount Buttons */}
            <div>
              <p className="text-sm text-gray-600 mb-2">Quick Select</p>
              <div className="grid grid-cols-3 gap-2">
                {quickAmounts.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setAmount(amt.toString())}
                    className={`py-2 px-4 rounded-lg border-2 transition ${
                      amount === amt.toString()
                        ? 'border-paytm-blue bg-paytm-blue text-white'
                        : 'border-gray-300 hover:border-paytm-blue'
                    }`}
                  >
                    ₹{amt}
                  </button>
                ))}
              </div>
            </div>

            {/* Payment Methods */}
            <div>
              <p className="text-sm font-medium text-gray-700 mb-3">Payment Method</p>
              <div className="space-y-2">
                {paymentMethods.map((method) => (
                  <motion.button
                    key={method.id}
                    type="button"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setPaymentMethod(method.id)}
                    className={`w-full flex items-center justify-between p-4 rounded-lg border-2 transition ${
                      paymentMethod === method.id
                        ? 'border-paytm-blue bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{method.icon}</span>
                      <span className="font-medium text-gray-700">{method.name}</span>
                    </div>
                    {paymentMethod === method.id && (
                      <span className="text-paytm-blue">✓</span>
                    )}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-paytm-blue text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-600 transition-colors shadow-lg"
            >
              Pay ₹{amount || '0'}
            </motion.button>
          </form>
        </motion.div>

        {/* Transaction Details */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mt-4">
          <h3 className="font-semibold text-gray-800 mb-3">Transaction Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-gray-600">
              <span>Service:</span>
              <span className="font-medium">{serviceName}</span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Payment Method:</span>
              <span className="font-medium">
                {paymentMethods.find(m => m.id === paymentMethod)?.name}
              </span>
            </div>
            <div className="flex justify-between text-gray-600">
              <span>Convenience Fee:</span>
              <span className="font-medium">₹0</span>
            </div>
            {amount && (
              <div className="flex justify-between text-gray-600 pt-2 border-t">
                <span className="font-semibold">Total Amount:</span>
                <span className="font-bold text-lg text-paytm-blue">₹{amount}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Success Modal */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-sm w-full text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <span className="text-4xl">✓</span>
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Payment Successful!</h3>
              <p className="text-gray-600 mb-6">
                Your payment of ₹{amount} has been processed successfully.
              </p>
              <button
                onClick={handleCloseModal}
                className="w-full bg-paytm-blue text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Failure Modal */}
      <AnimatePresence>
        {showFailure && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl p-8 max-w-sm w-full text-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <span className="text-4xl">✕</span>
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">Payment Failed</h3>
              <p className="text-gray-600 mb-6">
                Your payment could not be processed. Please try again.
              </p>
              <button
                onClick={handleCloseModal}
                className="w-full bg-red-500 text-white py-3 rounded-lg font-semibold hover:bg-red-600 transition"
              >
                Try Again
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Payment
