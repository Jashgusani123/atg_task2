import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Info, Mic, XCircle } from "lucide-react";
import { Button } from "../button";

interface CheckMicAccessProps {
  onSuccess: () => void;
}

export const CheckMicAccess = ({ onSuccess }: CheckMicAccessProps) => {
  const [loading, setLoading] = useState(false);
  const [denied, setDenied] = useState(false);
  const [blocked, setBlocked] = useState(false); // permanent block

  // Check permission status
  useEffect(() => {
    navigator.permissions
      ?.query({ name: "microphone" as PermissionName })
      .then((result) => {
        if (result.state === "denied") {
          setBlocked(true);
        }
      });
  }, []);

  const requestMicAccess = async () => {
    setLoading(true);
    setDenied(false);

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      stream.getTracks().forEach((t) => t.stop());
      onSuccess();
    } catch {
      setDenied(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-10 shadow-2xl"
    >
      <div className="text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-500/20 rounded-full mb-6">
          <Mic className="w-8 h-8 text-yellow-400" />
        </div>

        <h2 className="text-2xl font-bold text-white mb-2">
          Enable Microphone Access
        </h2>

        <p className="text-slate-300 mb-6">
          Click below to allow microphone access
        </p>

        {(denied || blocked) && (
          <div className="flex items-center gap-2 bg-red-500/20 border border-red-500/40 text-red-300 px-4 py-3 rounded-lg mb-6">
            <XCircle className="w-5 h-5" />
            <span>
              Microphone access denied.
              {blocked && " Please enable it from browser settings."}
            </span>
          </div>
        )}

        {/* Primary button */}
        <Button
          label={loading ? "Checking..." : "Check Microphone"}
          disabled={loading}
          onClick={requestMicAccess}
          className="bg-linear-to-bl hover:bg-linear-to-br  from-zinc-400 to-yellow-500 text-white font-semibold px-8 py-4 rounded-xl"
        />

        {/* Manual help */}
        {blocked && (
          <div className="mt-5 flex items-center justify-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-lg text-slate-300 text-sm">
            <Info className="w-4 h-4 text-slate-400 shrink-0" />
            <span>
              Go to browser address bar → click icon → allow microphone → reload
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
