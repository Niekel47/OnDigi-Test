export function reducer(state, action) {
  switch (action.type) {

    case "QUIZ_UPDATE_FIELD":
      return {
        ...state,
        quiz: {
          ...state.quiz,
          [action.field]: action.value
        },
        ui: {
          ...state.ui,
          dirty: true
        }
      };

    case "QUESTION_SELECT":
      return {
        ...state,
        selectedQuestionId: action.id
      };

    case "QUESTION_ADD":
      return state;

    case "QUESTION_REMOVE":
      return state;

    default:
      return state;
  }
}