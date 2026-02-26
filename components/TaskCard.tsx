"use client";

import { Draggable } from "@hello-pangea/dnd";
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";
import { Doc } from "@/convex/_generated/dataModel";
import { Trash2, User, Bot } from "lucide-react";

interface TaskCardProps {
  task: Doc<"tasks">;
  index: number;
}

export function TaskCard({ task, index }: TaskCardProps) {
  const deleteTask = useMutation(api.tasks.remove);

  const handleDelete = async () => {
    if (confirm("Are you sure you want to delete this task?")) {
      await deleteTask({ id: task._id });
    }
  };

  return (
    <Draggable draggableId={task._id} index={index}>
      {(provided, snapshot) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className={`bg-white p-4 rounded-lg shadow-sm border border-gray-200 group transition-all ${
            snapshot.isDragging
              ? "shadow-lg rotate-2 ring-2 ring-blue-400"
              : "hover:shadow-md"
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-medium text-gray-900 text-sm leading-tight flex-1">
              {task.title}
            </h3>
            <button
              onClick={handleDelete}
              className="opacity-0 group-hover:opacity-100 p-1 text-gray-400 hover:text-red-500 transition-opacity"
              title="Delete task"
            >
              <Trash2 size={14} />
            </button>
          </div>

          {task.description && (
            <p className="text-gray-600 text-xs mt-2 line-clamp-2">{task.description}</p>
          )}

          <div className="flex items-center justify-between mt-3">
            <div
              className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                task.assignee === "user"
                  ? "bg-blue-100 text-blue-700"
                  : "bg-purple-100 text-purple-700"
              }`}
            >
              {task.assignee === "user" ? (
                <>
                  <User size={12} />
                  <span>You</span>
                </>
              ) : (
                <>
                  <Bot size={12} />
                  <span>AI</span>
                </>
              )}
            </div>

            <span className="text-xs text-gray-400">
              {new Date(task.createdAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      )}
    </Draggable>
  );
}
