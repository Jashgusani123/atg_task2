import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Mic } from "lucide-react";
import { CheckMicAccess } from "../components/mic/check_mic_btn";
import { RecordingList } from "../components/mic/record_list";
import { RecordSentence } from "../components/mic/record_sentence";

// Recording type
interface Recording {
  id: number;
  url: string;
  timestamp: string;
}

export default function MicTest() {
  const [micAllowed, setMicAllowed] = useState<boolean>(false);
  const [recordings, setRecordings] = useState<Recording[]>([]);

  const handleNewRecording = (audioURL: string) => {
    const timestamp = new Date().toLocaleString();
    setRecordings((prev) => [
      { url: audioURL, timestamp, id: Date.now() },
      ...prev,
    ]);
  };

  const handleRetry = () => {
    setMicAllowed(false);
    setRecordings([]);
  };

  return (
    // Dark + yellow grid background (same as Homepage)
    <div className="min-h-screen bg-black grid_layout z-30 p-6">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center justify-center w-18 h-18 bg-yellow-500/20 rounded-full mb-6">
            <Mic className="w-12 h-12 text-yellow-400" />
          </div>
          <h1 className="text-5xl font-bold text-white mb-3">
            Microphone Test
          </h1>
          <p className="text-slate-300 text-lg">
            Test your microphone and record audio samples
          </p>
        </motion.div>

        {/* Mic permission */}
        <AnimatePresence mode="wait">
          {!micAllowed && (
            <CheckMicAccess onSuccess={() => setMicAllowed(true)} />
          )}
        </AnimatePresence>

        {/* Recording */}
        <AnimatePresence>
          {micAllowed && <RecordSentence onComplete={handleNewRecording} />}
        </AnimatePresence>

        {/* Recordings list */}
        <AnimatePresence>
          {recordings.length > 0 && (
            <RecordingList recordings={recordings} onRetry={handleRetry} />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
