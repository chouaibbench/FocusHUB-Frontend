import React, { useState } from "react";
import { Plus, Trash2, StickyNote } from "lucide-react";

const Notes = ({ notes, onAddNote, onDeleteNote, appMode }) => {
  const [newNote, setNewNote] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newNote.trim()) {
      onAddNote(newNote);
      setNewNote("");
    }
  };

  return (
    <div className="space-y-6 h-full flex flex-col">
      <div
        className={`p-6 rounded-3xl border transition-all ${
          appMode === "ramadan"
            ? "bg-slate-900 border-slate-800"
            : "bg-white border-slate-100"
        }`}
      >
        <form onSubmit={handleSubmit} className="relative">
          <textarea
            value={newNote}
            onChange={(e) => setNewNote(e.target.value)}
            placeholder="Quick notes about your focus..."
            className={`w-full p-4 pr-12 rounded-2xl resize-none border-0 focus:ring-2 focus:ring-opacity-50 transition-all ${
              appMode === "ramadan"
                ? "bg-slate-800 text-amber-50 placeholder-slate-500 focus:ring-amber-500"
                : "bg-slate-50 text-slate-900 placeholder-slate-400 focus:ring-emerald-600"
            }`}
            rows={3}
          />
          <button
            type="submit"
            disabled={!newNote.trim()}
            className={`absolute bottom-3 right-3 p-2 rounded-xl transition-all disabled:opacity-50 ${
              appMode === "ramadan"
                ? "bg-amber-500 text-slate-900"
                : "bg-emerald-600 text-white"
            }`}
          >
            <Plus className="w-5 h-5" />
          </button>
        </form>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {notes.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400">
            <StickyNote className="w-12 h-12 mb-2 opacity-20" />
            <p>No notes yet</p>
          </div>
        ) : (
          notes.map((note) => (
            <div
              key={note.id}
              className={`group p-4 rounded-2xl border transition-all relative ${
                appMode === "ramadan"
                  ? "bg-slate-900 border-slate-800 text-amber-50/80"
                  : "bg-white border-slate-100 text-slate-700"
              }`}
            >
              <p className="text-sm whitespace-pre-wrap">{note.text}</p>
              <div className="flex items-center justify-between mt-3">
                <span className="text-[10px] opacity-50">
                  {new Date(note.timestamp).toLocaleString()}
                </span>
                <button
                  onClick={() => onDeleteNote(note.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity p-1 text-red-400 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notes;
