import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { Button } from "../button";

interface RecordingListProps {
  recordings: { url: string; timestamp: string; id: number }[];
  onRetry: (id: number) => void;
}

export const RecordingList = ({ recordings, onRetry }: RecordingListProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
          <CheckCircle2 className="w-6 h-6 text-green-400" />
        </div>
        <div>
          <h3 className="text-2xl font-bold text-white">Recordings</h3>
          <p className="text-slate-400 text-sm">
            {recordings.length} audio sample
            {recordings.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/10">
              <th className="text-left py-4 px-4 text-slate-300 text-sm">#</th>
              <th className="text-left py-4 px-4 text-slate-300 text-sm">
                Timestamp
              </th>
              <th className="text-left py-4 px-4 text-slate-300 text-sm">
                Audio
              </th>
              <th className="text-right py-4 px-4 text-slate-300 text-sm">
                Retry
              </th>
            </tr>
          </thead>

          <tbody>
            {recordings.map((rec, index) => (
              <motion.tr
                key={rec.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="border-b border-white/5 hover:bg-white/5"
              >
                <td className="py-4 px-4 text-white">
                  {recordings.length - index}
                </td>

                <td className="py-4 px-4 text-slate-300 text-sm">
                  {rec.timestamp}
                </td>

                <td className="py-4 px-4">
                  <audio
                    controls
                    src={rec.url}
                    className="h-10 max-w-xs"
                    style={{ filter: "invert(1) hue-rotate(180deg)" }}
                  />
                </td>

                <td className="py-4 px-4 text-right">
                  {/* Retry per recording */}
                  <Button
                    label="Retry"
                    onClick={() => onRetry(rec.id)}
                    className="bg-white/10 hover:bg-white/20 text-white border border-white/20 px-4 py-2 rounded-lg inline-flex items-center gap-2"
                  />
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};
