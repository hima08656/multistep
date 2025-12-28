import React from 'react';

export default function StepPersonal({ values, onChange, onNext }) {
    return ( <
        div >
        <
        label > Name < /label> <
        input type = "text"
        value = { values.name }
        onChange = {
            (e) => onChange('name', e.target.value) }
        /> <
        label > Email < /label> <
        input type = "email"
        value = { values.email }
        onChange = {
            (e) => onChange('email', e.target.value) }
        /> <
        button type = "button"
        onClick = { onNext } > Next < /button> <
        /div>
    );
}