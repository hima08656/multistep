import React from 'react';

export default function StepAccount({ values, onChange, onPrev, onNext }) {
    return ( <
        div >
        <
        label > Username < /label> <
        input type = "text"
        value = { values.username }
        onChange = {
            (e) => onChange('username', e.target.value) }
        /> <
        label > Password < /label> <
        input type = "password"
        value = { values.password }
        onChange = {
            (e) => onChange('password', e.target.value) }
        /> <
        button type = "button"
        onClick = { onPrev } > Previous < /button> <
        button type = "button"
        onClick = { onNext } > Next < /button> <
        /div>
    );
}