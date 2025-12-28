import React from 'react';

export default function StepReview({ values, onPrev }) {
    return ( <
        div >
        <
        h3 > Review your details < /h3> <
        p > Name: { values.name } < /p> <
        p > Email: { values.email } < /p> <
        p > Username: { values.username } < /p> <
        p > Password: { values.password } < /p> <
        button type = "button"
        onClick = { onPrev } > Previous < /button> <
        button type = "submit" > Submit < /button> <
        /div>
    );
}