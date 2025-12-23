import { motion } from "framer-motion";
import { Button } from "../button";

interface ResultStateProps {
  audioURL: string;
  onRetry: () => void;
}

export const ResultState = ({ audioURL, onRetry }: ResultStateProps) => {
  return (
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      {/* Status */}
      <div className="text-green-400 font-medium space-y-1">
        <p>✅ Mic permission granted</p>
        <p>✅ Audio recorded</p>
      </div>

      {/* Replay */}
      <audio controls src={audioURL} />

      {/* Retry */}
      <Button
        label="Retry Test"
        onClick={onRetry}
        className="bg-gray-700 text-white hover:bg-gray-600"
      />
    </motion.div>
  );
};
