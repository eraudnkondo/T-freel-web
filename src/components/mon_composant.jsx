import { motion } from "framer-motion";

const MonComposant = () => {
  return (
    <motion.div
      animate={{ x: 100 }}
      transition={{ duration: 1 }}
      className="bg-blue-500 p-6 rounded-xl"
    >
      <h2 className="text-lg font-bold">Titre animé</h2>
    </motion.div>
  );
};

export default MonComposant;