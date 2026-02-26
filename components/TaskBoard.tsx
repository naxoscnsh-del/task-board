"use client";

import { useState } from "react";
import { DragDropContext, DropResult } from "@hello-pangea/dnd";
import { useQuery, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Column } from "./Column";
import { AddTaskDialog } from "./AddTaskDialog";
import { statusLabels } from "@/lib/utils";
import { Doc } from "@/convex/_generated/dataModel";

const columns = ["todo", "in_progress", "done"] as const;
type ColumnId = typeof columns[number];

export function TaskBoard() {
  const tasks = useQuery(api.tasks.getAll) || [];
  const moveTask = useMutation(api.tasks.moveTask);
  const [filter, setFilter] = useState<"all" | "user" | "ai">("all");

  const handleDragEnd = async (result: DropResult) => {
    if (!result.destination) return;

    const { draggableId, destination } = result;
    const newStatus = destination.droppableId as ColumnId;

    await moveTask({
      id: draggableId as any,
      newStatus,
    });
  };

  const filteredTasks = tasks.filter((task: Doc<"tasks">) =>
    filter === "all" ? true : task.assignee === filter
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <label className="text-sm font-medium text-gray-700">Filter by assignee:</label>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="user">You</option>
            <option value="ai">AI Assistant</option>
          </select>
        </div>
        <AddTaskDialog />
      </div>

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {columns.map((columnId) => (
            <Column
              key={columnId}
              id={columnId}
              title={statusLabels[columnId]}
              tasks={filteredTasks.filter((task: Doc<"tasks">) => task.status === columnId)}
            />
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}
