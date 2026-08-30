"use client";

import React, { useState, useEffect } from "react";
import { X, Key, Check, ShieldCheck, Zap } from "lucide-react";

interface CricApiModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveKey?: (key: string) => void;
}

export const REGISTERED_KEYS = [
  { id: "key-1", name: "User Active Key 1", key: "2b41fb90-b877-4b21-bd3e-d1c32733623a", status: "Active (100 Matches Feed)" },
  { id: "key-2", name: "User Backup Key 2", key: "10951e85-0ccb-40a0-ba8d-18428c1ea70e", status: "Backup Registered" },
];

export const CricApiModal: React.FC<CricApiModalProps> = ({
  isOpen,
  onClose,
  onSaveKey,
}) => {
  const [apiKey, setApiKey] = useState("");
  const [savedSuccess, setSavedSuccess] = useState(false);

  useEffect(() => {
    const existingKey = localStorage.getItem("cricpulse_cricapi_key") || REGISTERED_KEYS[0].key;
    setApiKey(existingKey);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSave = (selectedKey?: string) => {
    const keyToSave = selectedKey || apiKey;
    localStorage.setItem("cricpulse_cricapi_key", keyToSave);
    if (onSaveKey) onSaveKey(keyToSave);
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-lg bg-card border border-card-border rounded-2xl shadow-2xl overflow-hidden p-6">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-card-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-pitch/20 border border-pitch/40 flex items-center justify-center text-pitch">
              <Key className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Live Real CricAPI Key Pool</h2>
              <p className="text-xs text-slate-400">Manage both of your real live CricAPI keys</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Both Registered Keys List */}
        <div className="mt-5 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-cricket-gold" />
            <span>Registered Keys in Pool:</span>
          </div>

          {REGISTERED_KEYS.map((k) => (
            <div
              key={k.id}
              onClick={() => {
                setApiKey(k.key);
                handleSave(k.key);
              }}
              className={`p-3 rounded-xl border transition cursor-pointer flex items-center justify-between ${
                apiKey === k.key
                  ? "bg-pitch/10 border-pitch text-pitch"
                  : "bg-slate-900/60 border-card-border hover:border-slate-600 text-slate-300"
              }`}
            >
              <div>
                <div className="text-xs font-bold text-slate-200 flex items-center gap-2">
                  <span>{k.name}</span>
                  {apiKey === k.key && (
                    <span className="px-2 py-0.5 rounded-md bg-pitch/20 text-pitch font-mono text-[10px] uppercase font-black">
                      Active
                    </span>
                  )}
                </div>
                <div className="text-[11px] font-mono text-slate-400 mt-1">{k.key}</div>
                <div className="text-[10px] text-slate-500 mt-0.5">{k.status}</div>
              </div>
              <button className="px-3 py-1 rounded-lg text-xs font-bold bg-pitch text-slate-950 hover:brightness-110 transition">
                Use Key
              </button>
            </div>
          ))}
        </div>

        {/* Custom Input */}
        <div className="mt-5">
          <label className="block text-xs font-bold text-slate-300 mb-1.5">
            Or Custom CricAPI Key:
          </label>
          <div className="relative">
            <input
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Paste your CricAPI key here..."
              className="w-full pl-4 pr-10 py-2.5 rounded-xl bg-slate-900 border border-card-border text-xs font-mono text-slate-100 focus:outline-none focus:border-pitch"
            />
          </div>
        </div>

        {/* Active Protection Note */}
        <div className="mt-4 p-3 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-start gap-2.5 text-xs text-blue-300">
          <ShieldCheck className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
          <span>Both keys are pool-configured. If Key 1 or Key 2 runs low on credits, the system automatically fails over to keep your live scores uninterrupted!</span>
        </div>

        {/* Actions */}
        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-400 hover:text-slate-200 transition"
          >
            Cancel
          </button>
          <button
            onClick={() => handleSave()}
            className="px-5 py-2 rounded-xl bg-pitch text-slate-950 font-black text-xs shadow-lg shadow-pitch/20 hover:brightness-110 transition flex items-center gap-1.5"
          >
            {savedSuccess ? <Check className="w-4 h-4" /> : null}
            <span>{savedSuccess ? "Saved & Activated!" : "Save & Activate"}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
