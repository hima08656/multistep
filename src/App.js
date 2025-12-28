import React, { useReducer } from 'react';
import { formReducer, initialState, ACTIONS } from './hooks/formReducer';
import StepPersonal from './components/StepPersonal';
import StepAccount from './components/StepAccount';
import StepReview from './components/StepReview';

function App() {
    const [state, dispatch] = useReducer(formReducer, initialState);
    const { step, values, isSubmitted } = state;

    const updateField = (name, value) =>
        dispatch({ type: ACTIONS.UPDATE_FIELD, payload: { name, value } });

    const goNext = () => dispatch({ type: ACTIONS.NEXT_STEP });
    const goPrev = () => dispatch({ type: ACTIONS.PREVIOUS_STEP });
    const submitForm = (e) => {
        e.preventDefault();
        dispatch({ type: ACTIONS.SUBMIT_FORM });
    };

    return ( <
            div style = {
                { maxWidth: 500, margin: '40px auto', fontFamily: 'sans-serif' }
            } >
            <
            h1 > Multi - Step Registration < /h1> {!isSubmitted ? ( <
                form onSubmit = { submitForm } > {
                    step === 1 && ( <
                        StepPersonal values = { values }
                        onChange = { updateField }
                        onNext = { goNext }
                        />
                    )
                } {
                    step === 2 && ( <
                        StepAccount values = { values }
                        onChange = { updateField }
                        onPrev = { goPrev }
                        onNext = { goNext }
                        />
                    )
                } {
                    step === 3 && ( <
                        StepReview values = { values }
                        onPrev = { goPrev }
                        />
                    )
                } <
                /form>
            ) : ( <
                div >
                <
                h2 > Form submitted! < /h2> <
                pre > { JSON.stringify(values, null, 2) } < /pre> <
                button onClick = {
                    () => dispatch({ type: ACTIONS.RESET_FORM })
                } > Reset < /button> < /
                div >
            )
        } <
        /div>
);
}

export default App;