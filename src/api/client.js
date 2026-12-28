import axios from "axios";

// One axios instance for the whole app. The mock API runs on port 4000.
export const api = axios.create({
  baseURL: "http://localhost:4000",
  timeout: 8000,
});

// TODO (depends on your TASK.md): add interceptors here.
