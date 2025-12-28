export const initialState = {
    values: {
        name: '',
        email: '',
        username: '',
        password: '',
    },
    step: 1,
    isSubmitted: false,
    errors: {},
};

export const ACTIONS = {
    UPDATE_FIELD: 'UPDATE_FIELD',
    NEXT_STEP: 'NEXT_STEP',
    PREVIOUS_STEP: 'PREVIOUS_STEP',
    SUBMIT_FORM: 'SUBMIT_FORM',
    RESET_FORM: 'RESET_FORM',
    SET_ERRORS: 'SET_ERRORS',
};

export function formReducer(state, action) {
    switch (action.type) {
        case ACTIONS.UPDATE_FIELD:
            return {
                ...state,
                values: {
                    ...state.values,
                    [action.payload.name]: action.payload.value,
                },
            };
        case ACTIONS.NEXT_STEP:
            return {...state, step: Math.min(state.step + 1, 3) };
        case ACTIONS.PREVIOUS_STEP:
            return {...state, step: Math.max(state.step - 1, 1) };
        case ACTIONS.SUBMIT_FORM:
            return {...state, isSubmitted: true };
        case ACTIONS.RESET_FORM:
            return initialState;
        default:
            return state;
    }
}