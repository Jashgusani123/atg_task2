import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { Button } from "../button"; // Button component

interface RecordSentenceProps {
  onComplete: (audioURL: string) => void;
}

export const RecordSentence = ({ onComplete }: RecordSentenceProps) => {
  const [isRecording, setIsRecording] = useState(false);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      const chunks: Blob[] = [];

      recorder.ondataavailable = (e) => chunks.push(e.data);
      recorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/webm" });
        onComplete(URL.createObjectURL(blob));
        stream.getTracks().forEach((t) => t.stop());
      };

      recorder.start();
      setIsRecording(true);

      setTimeout(() => {
        recorder.stop();
        setIsRecording(false);
      }, 5000);
    } catch {
      alert("Failed to access microphone");
    }
  };

  return (
    // Recording card
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl mb-8"
    >
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500/20 rounded-full mb-6">
          <CheckCircle2 className="w-8 h-8 text-green-400" />
        </div>

        <h2 className="text-2xl font-bold text-white mb-3">
          Ready to Record
        </h2>

        <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-8 max-w-2xl mx-auto">
          <p className="text-white text-xl italic">
            Hello, this is a microphone test
          </p>
        </div>

        {/* Record button */}
        <Button
          label={isRecording ? "Recording... (5s)" : "Start Recording"}
          disabled={isRecording}
          onClick={startRecording}
          className="bg-linear-to-bl hover:bg-linear-to-br from-zinc-400 to-yellow-500 text-white font-semibold px-8 py-4 rounded-xl inline-flex items-center gap-3"
        />
      </div>
    </motion.div>
  );
};
