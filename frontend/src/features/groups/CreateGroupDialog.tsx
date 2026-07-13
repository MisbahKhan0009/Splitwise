import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Users, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { GroupIcon, GROUP_ICONS } from "@/components/ui/GroupIcon";
import { toast } from "@/components/ui/Toast";

interface CreateGroupDialogProps {
  open: boolean;
  onClose: () => void;
}

export function CreateGroupDialog({ open, onClose }: CreateGroupDialogProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [icon, setIcon] = useState("plane");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Group created!", `"${name}" is ready to use.`);
      setName("");
      setDescription("");
      setIcon("plane");
      onClose();
    }, 900);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="glass-card rounded-3xl p-6 w-full max-w-md shadow-2xl pointer-events-auto">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Users className="w-4.5 h-4.5 text-primary" />
                  </div>
                  <h3 className="font-semibold text-base">New Group</h3>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center text-muted-foreground transition-colors"
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Icon picker */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-2">
                    Group icon
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {GROUP_ICONS.map((i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setIcon(i)}
                        className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
                          icon === i
                            ? "bg-primary/15 ring-2 ring-primary/40 scale-110"
                            : "bg-muted hover:bg-muted/80"
                        }`}
                        aria-label={`Select ${i} icon`}
                      >
                        <GroupIcon icon={i} className="w-5 h-5" />
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                    Group name *
                  </label>
                  <input
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Tokyo Trip, Apartment 4B..."
                    className="w-full h-11 px-4 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="text-xs font-medium text-muted-foreground block mb-1.5">
                    Description <span className="text-muted-foreground/60">(optional)</span>
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    rows={2}
                    placeholder="What's this group for?"
                    className="w-full px-4 py-3 rounded-xl bg-muted/60 border border-border/50 text-sm outline-none focus:ring-2 focus:ring-ring placeholder:text-muted-foreground resize-none"
                  />
                </div>

                {/* Preview */}
                {name && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center gap-3 p-3 rounded-xl bg-accent/50"
                  >
                    <div className="w-9 h-9 rounded-xl bg-muted flex items-center justify-center">
                      <GroupIcon icon={icon} className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{name}</p>
                      {description && (
                        <p className="text-xs text-muted-foreground">{description}</p>
                      )}
                    </div>
                  </motion.div>
                )}

                <div className="flex gap-3 pt-1">
                  <Button type="button" variant="secondary" onClick={onClose} className="flex-1">
                    Cancel
                  </Button>
                  <Button type="submit" loading={loading} leftIcon={<Check className="w-4 h-4" />} className="flex-1">
                    Create Group
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
