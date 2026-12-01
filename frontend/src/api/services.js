import api from "./client";

// Helper to handle ApiResponse inconsistencies across controllers
// Note: loginUser & registerUser pass (statusCode, "message", data) while others pass (statusCode, data, "message")
export const authApi = {
  register: (payload) => api.post("/users/register", payload).then((r) => r.data),
  login: (payload) => api.post("/users/login", payload).then((r) => r.data),
  logout: () => api.get("/users/logout").then((r) => r.data),
  currentUser: () => api.get("/users/currentUser").then((r) => r.data),
  updateUser: (userName) => api.patch("/users/updateUser", { userName }).then((r) => r.data),
  changePassword: (updatePassword) =>
    api.post("/users/changePassword", { updatePassword }).then((r) => r.data),
};

export const quizApi = {
  listQuizzes: (params = {}) =>
    api.get("/quizzes/listQuizzes", { params }).then((r) => r.data),
  listQuizRounds: (quizId) =>
    api.get(`/quizzes/listQuizzesRounds/${quizId}`).then((r) => r.data),
  listRoundQuestions: (quizId, roundName) =>
    api
      .get(`/quizzes/listQuizzesRoundsQuestion/${quizId}/round`, {
        params: { roundName },
      })
      .then((r) => r.data),
};

export const sessionApi = {
  startQuiz: (quizId) => api.get(`/session/start/${quizId}`).then((r) => r.data),
  getCurrentRound: () => api.get("/session/current-round").then((r) => r.data),
  submitAnswer: (questionId, selectedOptionId) =>
    api
      .post("/session/submit-answer", { questionId, selectedOptionId })
      .then((r) => r.data),
  endSession: () => api.get("/session/end-session").then((r) => r.data),
};

export const rankingApi = {
  getLeaderboard: () => api.get("/ranking").then((r) => r.data),
};

export const adminApi = {
  createQuiz: (payload) => api.post("/admin", payload).then((r) => r.data),
  addRound: (quizId, payload) =>
    api.post(`/admin/${quizId}/rounds`, payload).then((r) => r.data),
  addQuestion: (quizId, roundId, payload) =>
    api
      .post(`/admin/${quizId}/rounds/${roundId}/questions`, payload)
      .then((r) => r.data),
};
