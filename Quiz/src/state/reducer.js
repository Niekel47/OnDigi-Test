export function reducer(state, action) {
  switch (action.type) {
    case "QUIZ_UPDATE_FIELD":
      return {
        ...state,
        quiz: {
          ...state.quiz,
          [action.field]: action.value,
        },
        ui: {
          ...state.ui,
          dirty: true,
        },
      };

    case "QUESTION_SELECT":
      return {
        ...state,
        selectedQuestionId: action.id,
      };

    case "QUESTION_ADD": {
      const nextQuestionNumber = state.quiz.questions.length + 1;

      const newQuestion = {
        id: `q-${Date.now()}`,
        name: `Question ${nextQuestionNumber}`,
        description: "",
        sortOrder: nextQuestionNumber,
        options: [],
        correctOptionValues: [],
      };

      return {
        ...state,
        quiz: {
          ...state.quiz,
          questions: [...state.quiz.questions, newQuestion],
        },
        selectedQuestionId: newQuestion.id,
        ui: {
          ...state.ui,
          dirty: true,
        },
      };
    }

    case "QUESTION_REMOVE": {
      const filteredQuestions = state.quiz.questions.filter(
        (question) => question.id !== action.id,
      );

      let nextSelectedQuestionId = state.selectedQuestionId;

      if (state.selectedQuestionId === action.id) {
        nextSelectedQuestionId =
          filteredQuestions.length > 0 ? filteredQuestions[0].id : null;
      }

      return {
        ...state,
        quiz: {
          ...state.quiz,
          questions: filteredQuestions,
        },
        selectedQuestionId: nextSelectedQuestionId,
        ui: {
          ...state.ui,
          dirty: true,
        },
      };
    }

    case "QUESTION_UPDATE_FIELD": {
      const updatedQuestions = state.quiz.questions.map((question) => {
        if (question.id !== action.id) return question;

        return {
          ...question,
          [action.field]: action.value,
        };
      });

      return {
        ...state,
        quiz: {
          ...state.quiz,
          questions: updatedQuestions,
        },
        ui: {
          ...state.ui,
          dirty: true,
        },
      };
    }

    default:
      return state;
  }
}