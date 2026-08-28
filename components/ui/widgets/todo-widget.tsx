"use client";

import { useState } from "react";
import { Plus, Check, Trash2 } from "lucide-react";
import { initialChecklist, type ChecklistItem } from "@/lib/data";

export function TodoWidget() {
  const [items, setItems] = useState<ChecklistItem[]>(initialChecklist);
  const [newLabel, setNewLabel] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const toggleItem = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const addItem = () => {
    if (!newLabel.trim()) return;
    setItems((prev) => [
      ...prev,
      { id: Date.now().toString(), label: newLabel.trim(), completed: false },
    ]);
    setNewLabel("");
    setIsAdding(false);
  };

  return (
    <div className="relative flex w-[280px] flex-col rounded-3xl border border-hairline bg-paper p-5 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.1)]">
      <span className="font-mono text-[10px] uppercase tracking-widest text-ink-faint">
        TODO LIST
      </span>
      <h3 className="mt-1 font-display text-lg font-bold text-ink">
        My Checklist
      </h3>

      <div className="mt-4 flex flex-col gap-2">
        {items.map((item) => (
          <div
            key={item.id}
            onClick={() => toggleItem(item.id)}
            className="group flex cursor-pointer items-center justify-between rounded-xl bg-paper-raised/70 px-3 py-2.5 transition hover:bg-paper-raised"
          >
            <div className="flex items-center gap-2.5 overflow-hidden">
              <div
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border transition ${
                  item.completed
                    ? "border-signal bg-signal text-white"
                    : "border-hairline bg-paper"
                }`}
              >
                {item.completed && <Check className="h-3 w-3 stroke-[3]" />}
              </div>
              <span
                className={`truncate text-[13px] transition ${
                  item.completed
                    ? "text-ink-faint line-through"
                    : "font-medium text-ink"
                }`}
              >
                {item.label}
              </span>
            </div>
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeItem(item.id);
              }}
              className="opacity-0 transition group-hover:opacity-100 text-ink-faint hover:text-ink"
              aria-label="Remove item"
            >
              <Trash2 className="h-3 w-3" />
            </button>
          </div>
        ))}

        {isAdding && (
          <div className="flex items-center gap-2 rounded-xl bg-paper-raised px-3 py-2">
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addItem()}
              placeholder="New task..."
              autoFocus
              className="w-full bg-transparent text-[13px] text-ink outline-none placeholder:text-ink-faint"
            />
          </div>
        )}
      </div>

      {/* Floating Blue Add Button */}
      <button
        onClick={() => {
          if (isAdding && newLabel) {
            addItem();
          } else {
            setIsAdding(!isAdding);
          }
        }}
        className="absolute -bottom-2 -right-2 flex h-10 w-10 items-center justify-center rounded-full bg-signal text-white shadow-md transition hover:scale-105 active:scale-95"
        aria-label="Add task"
      >
        <Plus className="h-5 w-5 stroke-[2.5]" />
      </button>
    </div>
  );
}
