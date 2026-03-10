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

    case "OPTION_ADD": {
      const updatedQuestions = state.quiz.questions.map((question) => {
        if (question.id !== action.questionId) return question;

        const nextOptionNumber = question.options.length + 1;

        const newOption = {
          id: `o-${Date.now()}`,
          value: `option_${nextOptionNumber}`,
          label: `Option ${nextOptionNumber}`,
          sortOrder: nextOptionNumber,
        };

        return {
          ...question,
          options: [...question.options, newOption],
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

    case "OPTION_UPDATE_FIELD": {
      const updatedQuestions = state.quiz.questions.map((question) => {
        if (question.id !== action.questionId) return question;

        const oldOption = question.options.find(
          (option) => option.id === action.optionId,
        );

        const updatedOptions = question.options.map((option) => {
          if (option.id !== action.optionId) return option;

          return {
            ...option,
            [action.field]: action.value,
          };
        });

        let updatedCorrectOptionValues = question.correctOptionValues;

        if (
          action.field === "value" &&
          oldOption &&
          question.correctOptionValues.includes(oldOption.value)
        ) {
          updatedCorrectOptionValues = question.correctOptionValues.map(
            (value) => (value === oldOption.value ? action.value : value),
          );
        }

        return {
          ...question,
          options: updatedOptions,
          correctOptionValues: updatedCorrectOptionValues,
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

    case "OPTION_REMOVE": {
      const updatedQuestions = state.quiz.questions.map((question) => {
        if (question.id !== action.questionId) return question;

        const optionToRemove = question.options.find(
          (option) => option.id === action.optionId,
        );

        const filteredOptions = question.options.filter(
          (option) => option.id !== action.optionId,
        );

        const updatedCorrectOptionValues = optionToRemove
          ? question.correctOptionValues.filter(
              (value) => value !== optionToRemove.value,
            )
          : question.correctOptionValues;

        return {
          ...question,
          options: filteredOptions,
          correctOptionValues: updatedCorrectOptionValues,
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

    case "TOGGLE_CORRECT_OPTION": {
      const updatedQuestions = state.quiz.questions.map((question) => {
        if (question.id !== action.questionId) return question;

        const isChecked = question.correctOptionValues.includes(action.value);

        const updatedCorrectOptionValues = isChecked
          ? question.correctOptionValues.filter((value) => value !== action.value)
          : [...question.correctOptionValues, action.value];

        return {
          ...question,
          correctOptionValues: updatedCorrectOptionValues,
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