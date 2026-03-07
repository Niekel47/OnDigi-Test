export const initialState = {
  quiz: {
    name: "",
    description: "",
    questions: []
  },

  selectedQuestionId: null,

  ui: {
    dirty: false,
    errors: {}
  }
};