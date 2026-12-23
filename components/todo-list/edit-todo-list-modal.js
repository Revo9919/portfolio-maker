"use client";
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { updateTodoList } from "@/actions/todo-list";
import { Textarea } from "@/components/ui/textarea";
import { X, Plus, Trash2, CheckSquare, Square } from "lucide-react";

export default function EditTodoListModal({ todo, onClose, onTodoUpdated }) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    _id: todo._id,
    title: todo.title || "",
    description: todo.description || "",
    targetDate: todo.targetDate ? new Date(todo.targetDate).toISOString().split('T')[0] : "",
    category: todo.category || "",
    priority: todo.priority || "Medium",
    status: todo.status || "Not Started",
    milestones: todo.milestones || [],
    resources: todo.resources || [],
    notes: todo.notes || "",
    progress: todo.progress || 0,
  });
  const [newMilestone, setNewMilestone] = useState({ description: "", deadline: "", completed: false });
  const [newResource, setNewResource] = useState({ title: "", link: "", type: "" });
  const [activeTab, setActiveTab] = useState("general");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleMilestoneChange = (e) => {
    const { name, value } = e.target;
    setNewMilestone((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleResourceChange = (e) => {
    const { name, value } = e.target;
    setNewResource((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const addMilestone = () => {
    if (!newMilestone.description.trim()) return;
    
    setFormData((prev) => ({
      ...prev,
      milestones: [...prev.milestones, { ...newMilestone }],
    }));
    
    setNewMilestone({ description: "", deadline: "", completed: false });
  };

  const removeMilestone = (index) => {
    setFormData((prev) => ({
      ...prev,
      milestones: prev.milestones.filter((_, i) => i !== index),
    }));
  };

  const toggleMilestoneCompletion = (index) => {
    setFormData((prev) => {
      const updatedMilestones = [...prev.milestones];
      updatedMilestones[index] = {
        ...updatedMilestones[index],
        completed: !updatedMilestones[index].completed
      };
      return {
        ...prev,
        milestones: updatedMilestones
      };
    });
  };

  const addResource = () => {
    if (!newResource.title.trim() || !newResource.link.trim()) return;
    
    setFormData((prev) => ({
      ...prev,
      resources: [...prev.resources, { ...newResource }],
    }));
    
    setNewResource({ title: "", link: "", type: "" });
  };

  const removeResource = (index) => {
    setFormData((prev) => ({
      ...prev,
      resources: prev.resources.filter((_, i) => i !== index),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.title) return;

    try {
      setIsSubmitting(true);
      
      const { _id, progress, ...data } = formData;
      const updatedTodo = await updateTodoList(_id, { ...data, targetDate: data.targetDate || null });
      onTodoUpdated(updatedTodo);
    } catch (error) {
      console.error("Error updating todo:", error);
      alert("The list could not be saved. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white text-gray-800 dark:bg-slate-800 dark:text-white rounded-lg shadow-lg p-6">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <X size={20} />
        </button>
        
        <h2 className="text-xl font-semibold mb-5">Edit To Do List</h2>
        
        <div className="mb-4 flex border-b">
          <button
            type="button"
            className={`px-4 py-2 ${activeTab === 'general' ? 'border-b-2 border-primary font-medium' : ''}`}
            onClick={() => setActiveTab('general')}
          >
            General
          </button>
          <button
            type="button"
            className={`px-4 py-2 ${activeTab === 'milestones' ? 'border-b-2 border-primary font-medium' : ''}`}
            onClick={() => setActiveTab('milestones')}
          >
            Milestones
          </button>
          <button
            type="button"
            className={`px-4 py-2 ${activeTab === 'resources' ? 'border-b-2 border-primary font-medium' : ''}`}
            onClick={() => setActiveTab('resources')}
          >
            Resources
          </button>
        </div>
        
        <form onSubmit={handleSubmit}>
          {activeTab === 'general' && (
            <div>
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Title *</label>
                <Input
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  placeholder="e.g., Complete project documentation"
                  required
                  className="w-full"
                />
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Description</label>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Detailed description of your task"
                  className="w-full"
                  rows={3}
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Target Date</label>
                  <Input
                    type="date"
                    name="targetDate"
                    value={formData.targetDate}
                    onChange={handleChange}
                    className="w-full"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <Input
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="e.g., Work, Personal, Shopping"
                    className="w-full"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Priority</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className="w-full rounded-md border border-input px-3 py-2 bg-white dark:bg-slate-900"
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-1">Status</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleChange}
                    className="w-full rounded-md border border-input px-3 py-2 bg-white dark:bg-slate-900"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                </div>
              </div>
              
              <div className="mb-4">
                <label className="block text-sm font-medium mb-1">Notes</label>
                <Textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Additional notes or thoughts about this task"
                  className="w-full"
                  rows={2}
                />
              </div>
            </div>
          )}
          
          {activeTab === 'milestones' && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">
                  Milestones ({formData.milestones.filter(m => m.completed).length}/{formData.milestones.length})
                </h3>
                <p className="text-sm text-gray-500 mb-4">Break down your task into smaller, achievable milestones</p>
                
                <div className="space-y-4 mb-4">
                  {formData.milestones.map((milestone, index) => (
                    <div key={index} className="p-3 rounded-md flex items-start justify-between bg-gray-100 dark:bg-slate-700">
                      <div className="flex items-start gap-2">
                        <button
                          type="button"
                          onClick={() => toggleMilestoneCompletion(index)}
                          className={`flex-shrink-0 mt-0.5 ${milestone.completed ? 'text-green-500' : 'text-gray-400'}`}
                        >
                          {milestone.completed ? <CheckSquare size={18} /> : <Square size={18} />}
                        </button>
                        <div>
                          <div className={`font-medium ${milestone.completed ? 'line-through opacity-70' : ''}`}>
                            {milestone.description}
                          </div>
                          {milestone.deadline && (
                            <div className="text-xs text-gray-500 dark:text-gray-400">
                              Due by: {new Date(milestone.deadline).toLocaleDateString()}
                            </div>
                          )}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeMilestone(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 rounded-md bg-gray-100 dark:bg-slate-700">
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-1">Milestone Description</label>
                    <Input
                      name="description"
                      value={newMilestone.description}
                      onChange={handleMilestoneChange}
                      placeholder="e.g., Research phase complete"
                      className="w-full"
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-1">Deadline (Optional)</label>
                    <Input
                      type="date"
                      name="deadline"
                      value={newMilestone.deadline}
                      onChange={handleMilestoneChange}
                      className="w-full"
                    />
                  </div>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addMilestone}
                    className="w-full"
                  >
                    <Plus size={16} className="mr-2" />
                    Add Milestone
                  </Button>
                </div>
              </div>
            </div>
          )}
          
          {activeTab === 'resources' && (
            <div>
              <div className="mb-6">
                <h3 className="text-lg font-medium mb-2">Resources</h3>
                <p className="text-sm text-gray-500 mb-4">Add useful resources that will help you complete this task</p>
                
                <div className="space-y-4 mb-4">
                  {formData.resources.map((resource, index) => (
                    <div key={index} className="p-3 rounded-md flex items-start justify-between bg-gray-100 dark:bg-slate-700">
                      <div>
                        <div className="font-medium mb-1">{resource.title}</div>
                        <div className="text-xs underline mb-1">
                          <a href={resource.link} target="_blank" rel="noopener noreferrer">
                            {resource.link}
                          </a>
                        </div>
                        {resource.type && (
                          <div className="text-xs text-gray-500 dark:text-gray-400">
                            Type: {resource.type}
                          </div>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeResource(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 rounded-md bg-gray-100 dark:bg-slate-700">
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-1">Resource Name</label>
                    <Input
                      name="title"
                      value={newResource.title}
                      onChange={handleResourceChange}
                      placeholder="e.g., Reference Document"
                      className="w-full"
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-1">Link</label>
                    <Input
                      name="link"
                      value={newResource.link}
                      onChange={handleResourceChange}
                      placeholder="https://..."
                      className="w-full"
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="block text-sm font-medium mb-1">Type</label>
                    <select
                      name="type"
                      value={newResource.type}
                      onChange={handleResourceChange}
                      className="w-full rounded-md border border-input px-3 py-2 bg-white dark:bg-slate-900"
                    >
                      <option value="">Select Type</option>
                      <option value="Document">Document</option>
                      <option value="Website">Website</option>
                      <option value="Contact">Contact</option>
                      <option value="Tool">Tool</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addResource}
                    className="w-full"
                  >
                    <Plus size={16} className="mr-2" />
                    Add Resource
                  </Button>
                </div>
              </div>
            </div>
          )}
          
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t">
            <Button type="button" variant="outline" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting} className="bg-primary hover:bg-primary/90">
              {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
