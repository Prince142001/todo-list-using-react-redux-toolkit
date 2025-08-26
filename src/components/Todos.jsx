import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeTodo, updateTodo, toggleTodo } from "../features/todo/todoSlice";
import { Trash2, CheckCircle2, ListTodo, Edit2, Check, X } from "lucide-react";

function Todos() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const startEdit = (todo) => {
    setEditId(todo.id);
    setEditText(todo.text);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditText("");
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      dispatch(updateTodo({ id, text: editText.trim() }));
      setEditId(null);
      setEditText("");
    }
  };

  const completedTodos = todos.filter((todo) => todo.completed).length;
  const activeTodos = todos.length - completedTodos;

  if (todos.length === 0) {
    return (
      <div className="max-w-md mx-auto">
        <div className="bg-gray-50 rounded-xl border-2 border-dashed border-gray-300 p-12 text-center">
          <ListTodo className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-600 mb-2">
            No tasks yet
          </h3>
          <p className="text-gray-500">
            Add your first task above to get started!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
          <h2 className="text-xl font-bold text-white flex items-center justify-between">
            <div className="flex items-center">
              <CheckCircle2 className="h-6 w-6 mr-2" />
              My Tasks
            </div>
            <div className="text-sm font-normal opacity-90">
              {completedTodos}/{todos.length} done
            </div>
          </h2>
        </div>

        <div className="divide-y divide-gray-100">
          {todos.map((todo, index) => {
            return (
              <div
                key={todo.id}
                className={`group px-6 py-4 hover:bg-gray-50 transition-all duration-200 ${
                  todo.completed ? "bg-gray-25" : ""
                }`}
              >
                <div className="flex items-center">
                  <button
                    onClick={() => dispatch(toggleTodo(todo.id))}
                    className={`mr-4 w-5 h-5 rounded border-2 flex items-center justify-center transition-all duration-200 ${
                      todo.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300 hover:border-green-400"
                    }`}
                    aria-label={`Mark task ${
                      todo.completed ? "incomplete" : "complete"
                    }`}
                  >
                    {todo.completed && <Check className="h-3 w-3" />}
                  </button>

                  <div className="flex-1 min-w-0">
                    {editId === todo.id ? (
                      <div className="flex items-center">
                        <input
                          className="border rounded px-2 py-1 flex-grow mr-2"
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit(todo.id);
                            if (e.key === "Escape") cancelEdit();
                          }}
                          autoFocus
                        />
                        <button
                          onClick={() => saveEdit(todo.id)}
                          className="mr-2 p-1 text-green-600 hover:bg-green-50 rounded"
                        >
                          <Check className="h-4 w-4" />
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="p-1 text-gray-400 hover:bg-gray-50 rounded"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <p
                          className={`text-gray-800 font-medium leading-relaxed break-words transition-all duration-200 ${
                            todo.completed ? "line-through text-gray-500" : ""
                          }`}
                        >
                          {todo.text}
                        </p>
                        <div className="flex items-center mt-1 space-x-2">
                          <span className="text-xs text-gray-500">
                            Task #{index + 1}
                          </span>
                          {todo.completed && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                              Completed
                            </span>
                          )}
                        </div>
                      </>
                    )}
                  </div>

                  {editId !== todo.id && (
                    <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <button
                        onClick={() => startEdit(todo)}
                        className="p-2 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-all duration-200"
                        aria-label={`Edit task: ${todo.text}`}
                      >
                        <Edit2 className="h-4 w-4" />
                      </button>

                      <button
                        onClick={() => dispatch(removeTodo(todo.id))}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all duration-200"
                        aria-label={`Delete task: ${todo.text}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gray-50 px-6 py-3 border-t border-gray-100">
          <div className="flex justify-between items-center text-sm text-gray-600">
            <p>
              {activeTodos === 0
                ? "All tasks completed! 🎉"
                : `${activeTodos} ${
                    activeTodos === 1 ? "task" : "tasks"
                  } remaining`}
            </p>
            {completedTodos > 0 && (
              <p className="text-green-600">{completedTodos} completed</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Todos;
