import {useState} from "react";

type PropsEditableSpan ={
    value: string;
}

export const EditableSpan = (props: PropsEditableSpan) => {
    return <span>{props.value}</span>
}
