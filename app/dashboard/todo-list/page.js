"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { getUserTodoLists, deleteTodoList } from "@/actions/todo-list";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import CreateTodoListModal from "@/components/todo-list/create-todo-list-modal";
import EditTodoListModal from "@/components/todo-list/edit-todo-list-modal";

export default function TodoListDashboard() {
    const [todos, setTodos] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [editingTodo, setEditingTodo] = useState(null);
    const router = useRouter();

    useEffect(() => {
        const loadTodos = async () => {
            try {
                const data = await getUserTodoLists();
                setTodos(data);
            } catch (error) {
                console.error("Failed to load todo lists:", error);
            } finally {
                setIsLoading(false);
            }
        };
        
        loadTodos();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this todo list?")) {
            try {
                await deleteTodoList(id);
                setTodos(todos.filter((todo) => todo._id !== id));
            } catch (error) {
                console.error("Error deleting todo list:", error);
            }
        }
    };

    const handleCreate = () => {
        setShowCreateModal(true);
    };

    const handleEdit = (todo) => {
        setEditingTodo(todo);
    };

    const handleTodoCreated = (newTodo) => {
        setTodos([...todos, newTodo]);
        setShowCreateModal(false);
    };

    const handleTodoUpdated = (updatedTodo) => {
        setTodos(todos.map(todo => 
            todo._id === updatedTodo._id ? updatedTodo : todo
        ));
        setEditingTodo(null);
    };

    const getStatusColor = (status) => {
        switch(status) {
            case 'Not Started': return 'bg-gray-200 dark:bg-slate-600';
            case 'In Progress': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-white';
            case 'Completed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-white';
            default: return 'bg-gray-200 dark:bg-slate-600';
        }
    };

    const getPriorityColor = (priority) => {
        switch(priority) {
            case 'Low': return 'bg-blue-100 text-blue-800 dark:bg-slate-600 dark:text-white';
            case 'Medium': return 'bg-amber-100 text-amber-800 dark:bg-amber-600 dark:text-white';
            case 'High': return 'bg-red-100 text-red-800 dark:bg-red-600 dark:text-white';
            default: return 'bg-gray-100 text-gray-800 dark:bg-slate-600 dark:text-white';
        }
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
                    To Do List
                </h1>
                <div className="flex gap-4">
                    <Link href="/dashboard">
                        <Button variant="outline">Back to Dashboard</Button>
                    </Link>
                    <Button 
                        className="bg-primary hover:bg-primary/90"
                        onClick={handleCreate}
                    >
                        Add New Todo
                    </Button>
                </div>
            </div>

            {isLoading ? (
                <div className="flex justify-center py-10">
                    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
                </div>
            ) : todos.length === 0 ? (
                <div className="text-center py-10 text-gray-800 dark:text-white">
                    <p className="text-xl mb-4">You haven't created any todo lists yet.</p>
                    <Button 
                        className="bg-primary hover:bg-primary/90"
                        onClick={handleCreate}
                    >
                        Create Your First Todo List
                    </Button>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {todos.map((todo) => (
                        <div
                            key={todo._id}
                            className="p-6 rounded-lg shadow-md bg-white dark:bg-slate-800 h-full flex flex-col"
                        >
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className="flex items-center gap-2 mb-2">
                                        <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                                            {todo.title}
                                        </h3>
                                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${getPriorityColor(todo.priority)}`}>
                                            {todo.priority}
                                        </span>
                                    </div>
                                    {todo.category && (
                                        <span className="inline-block mt-1 px-2 py-1 text-xs rounded-full 
                                        bg-gray-100 text-gray-700 dark:bg-slate-700 dark:text-gray-300">
                                            {todo.category}
                                        </span>
                                    )}
                                </div>
                                <div className="flex gap-2">
                                    <Button 
                                        variant="outline" 
                                        size="sm"
                                        onClick={() => handleEdit(todo)}
                                    >
                                        Edit
                                    </Button>
                                    <Button 
                                        variant="outline" 
                                        size="sm" 
                                        className="text-red-600 hover:text-red-700 dark:text-red-400 dark:hover:text-red-300"
                                        onClick={() => handleDelete(todo._id)}
                                    >
                                        Delete
                                    </Button>
                                </div>
                            </div>

                            {todo.description && (
                                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">
                                    {todo.description}
                                </p>
                            )}

                            <div className="mb-3">
                                <div className="flex justify-between text-sm mb-1">
                                    <span className="text-gray-600 dark:text-gray-300">Progress</span>
                                    <span className="font-medium text-gray-600 dark:text-gray-300">{todo.progress}%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-slate-700 rounded-full h-2.5">
                                    <div
                                        className="bg-primary h-2.5 rounded-full"
                                        style={{ width: `${todo.progress}%` }}
                                    ></div>
                                </div>
                            </div>

                            <div className="flex justify-between mb-2">
                                <span className="text-sm text-gray-500 dark:text-gray-400">
                                    Status: <span className={`ml-1 rounded px-1.5 py-0.5 text-xs ${getStatusColor(todo.status)}`}>
                                        {todo.status}
                                    </span>
                                </span>
                                {todo.targetDate && (
                                    <span className="text-sm text-gray-500 dark:text-gray-400">
                                        Target: {format(new Date(todo.targetDate), 'MMM d, yyyy')}
                                    </span>
                                )}
                            </div>

                            {todo.milestones && todo.milestones.length > 0 && (
                                <div className="mt-2 mb-2">
                                    <h4 className="text-sm font-semibold mb-1 text-gray-700 dark:text-gray-300">
                                        Milestones ({todo.milestones.filter(m => m.completed).length}/{todo.milestones.length})
                                    </h4>
                                    <ul className="text-xs text-gray-600 dark:text-gray-400">
                                        {todo.milestones.slice(0, 3).map((milestone, index) => (
                                            <li key={index} className="flex items-center gap-1 mb-1">
                                                <span className={`w-3 h-3 rounded-full inline-block ${milestone.completed ? 'bg-green-500' : 'bg-gray-300 dark:bg-gray-600'}`}></span>
                                                {milestone.description}
                                            </li>
                                        ))}
                                        {todo.milestones.length > 3 && (
                                            <li className="text-xs italic">
                                                +{todo.milestones.length - 3} more milestones
                                            </li>
                                        )}
                                    </ul>
                                </div>
                            )}

                            <div className="mt-auto">
                                {todo.notes && (
                                    <div className="mt-3 text-sm text-gray-500 dark:text-gray-400 italic">
                                        <p className="line-clamp-2">{todo.notes}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            {showCreateModal && (
                <CreateTodoListModal 
                    onClose={() => setShowCreateModal(false)} 
                    onTodoCreated={handleTodoCreated}
                />
            )}
            
            {editingTodo && (
                <EditTodoListModal 
                    todo={editingTodo}
                    onClose={() => setEditingTodo(null)} 
                    onTodoUpdated={handleTodoUpdated}
                />
            )}
        </div>
    );
}