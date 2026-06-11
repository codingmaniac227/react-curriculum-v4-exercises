import { useContext, useState } from 'react';
import { SurveyContext } from '../SurveyContext';
import { QUESTION_TYPES } from '../surveyReducer';
import styles from '../StudentWork.module.css';

// Question Item Component - Students will add Edit/Delete functionality here
export function QuestionItem({ question }) {
  //HINT: use these with controlled form
  const [workingText, setWorkingText] = useState(question.question);
  const [optionDrafts, setOptionDrafts] = useState(question.options);
  const { state, dispatch } = useContext(SurveyContext);

  // Helper function to convert type to title case
  const formatQuestionType = (type) => {
    return type
      .split('-')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join('-');
  };

  // TODO: Students will add edit functionality here
  const handleEdit = () => {
    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: {
        questionId:
          state.ui.editingQuestionId === question.id ? null : question.id,
      },
    });
  };

  // TODO: Students will add save functionality here
  const handleSave = (e) => {
    e.preventDefault();

    dispatch({
      type: 'UPDATE_QUESTION_TEXT',
      payload: {
        questionId: question.id,
        newText: workingText,
      },
    });

    dispatch({
      type: 'SET_EDITING_QUESTION',
      payload: {
        questionId: null,
      },
    });
  };

  const handleOptionTextChange = (index, newText) => {
    setOptionDrafts((prevOptions) =>
      prevOptions.map((option, optionIndex) =>
        optionIndex === index ? newText : option
      )
    );
  };

  const handleSaveOption = (index) => {
    dispatch({
      type: 'UPDATE_OPTION_TEXT',
      payload: {
        questionId: question.id,
        optionIndex: index,
        newText: optionDrafts[index],
      },
    });
  };

  const handleDeleteOption = (index) => {
    dispatch({
      type: 'DELETE_OPTION_FROM_QUESTION',
      payload: {
        questionId: question.id,
        optionIndex: index,
      },
    });

    setOptionDrafts((prevOptions) =>
      prevOptions.filter((_, optionIndex) => optionIndex !== index)
    );
  };

  const handleAddOption = () => {
    const optionText = window.prompt('Enter new option text');

    if (!optionText?.trim()) return;

    dispatch({
      type: 'ADD_OPTION_TO_QUESTION',
      payload: {
        questionId: question.id,
        optionText,
      },
    });

    setOptionDrafts((prevOptions) => [...prevOptions, optionText]);
  };

  // TODO: Students will add delete functionality here
  const handleDelete = () => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this question?'
    );

    if (confirmed) {
      dispatch({
        type: 'DELETE_QUESTION',
        payload: {
          id: question.id,
        },
      });
    }
  };

  return (
    <div className={styles['question-item']}>
      <div className={styles['question-header']}>
        <span className={styles['question-type']}>
          Question Type: {formatQuestionType(question.type)}
        </span>
        <div className={styles['question-actions']}>
          {/* TODO: Students add Edit and Delete buttons here */}
          <button className={styles['edit-btn']} onClick={handleEdit}>
            {state.ui.editingQuestionId === question.id ? 'Cancel' : 'Edit'}{' '}
            (TODO)
          </button>
          <button className={styles['delete-btn']} onClick={handleDelete}>
            Delete (TODO)
          </button>
        </div>
      </div>

      {/* TODO: Students will add conditional controlled form to edit question here */}
      {question.id === state.ui.editingQuestionId ? (
        <form onSubmit={handleSave}>
          <label htmlFor="editedQuestion"></label>
          <input
            id="editedQuestion"
            type="text"
            value={workingText}
            onChange={(e) => setWorkingText(e.target.value)}
          />
          <button type="submit">Save</button>

          <button type="button" onClick={handleEdit}>
            Cancel
          </button>
        </form>
      ) : (
        <div className={styles['question-content']}>
          <h3>{question.question}</h3>
        </div>
      )}

      {question.type === QUESTION_TYPES.MULTIPLE_CHOICE && (
        <div className={styles['options-section']}>
          <h4>Answer Options:</h4>
          <ul>
            {question.options.map((option, index) => (
              <li key={index} className={styles['option-item']}>
                {question.id === state.ui.editingQuestionId ? (
                  <>
                    <input
                      type="text"
                      value={optionDrafts[index] ?? option}
                      onChange={(e) =>
                        handleOptionTextChange(index, e.target.value)
                      }
                    />

                    <button
                      type="button"
                      onClick={() => handleSaveOption(index)}
                    >
                      Save
                    </button>

                    <button
                      type="button"
                      disabled={question.options.length <= 2}
                      onClick={() => handleDeleteOption(index)}
                    >
                      Delete
                    </button>
                  </>
                ) : (
                  <span className={styles['option-text']}>{option}</span>
                )}
              </li>
            ))}
          </ul>

          {question.id === state.ui.editingQuestionId && (
            <button type="button" onClick={handleAddOption}>
              + Add Option
            </button>
          )}
        </div>
      )}
    </div>
  );
}
