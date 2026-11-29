
"use strict";

/*
 * SecureTask — Frontend API Client
 *
 * Responsibility:
 * - Communicate with the FastAPI backend.
 * - Handle HTTP requests and JSON responses.
 * - Provide consistent error handling.
 */

const API_BASE_URL = "http://127.0.0.1:8000/api/v1";


async function request(endpoint, options = {}) {

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        }
    );

    // DELETE returns HTTP 204 with no response body.
    if (response.status === 204) {
        return null;
    }

    const data = await response.json();

    if (!response.ok) {

        const message =
            typeof data.detail === "string"
                ? data.detail
                : "An API request failed.";

        throw new Error(message);
    }

    return data;
}


// Retrieve all tasks.
async function getTasks() {
    return request("/tasks");
}


// Retrieve one task.
async function getTask(taskId) {
    return request(`/tasks/${taskId}`);
}


// Create a task.
async function createTask(taskData) {
    return request("/tasks", {
        method: "POST",
        body: JSON.stringify(taskData)
    });
}


// Update an existing task.
async function updateTask(taskId, taskData) {
    return request(`/tasks/${taskId}`, {
        method: "PATCH",
        body: JSON.stringify(taskData)
    });
}


// Delete a task.
async function deleteTask(taskId) {
    return request(`/tasks/${taskId}`, {
        method: "DELETE"
    });
}

