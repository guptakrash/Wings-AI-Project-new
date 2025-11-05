import { motion } from 'framer-motion'

function ServiceCard({ icon, title, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="flex flex-col items-center justify-center p-4 cursor-pointer bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-xs font-medium text-gray-700 text-center">{title}</p>
    </motion.div>
  )
}

export default ServiceCard


