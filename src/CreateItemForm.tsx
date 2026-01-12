import {Button} from "./Button.tsx";
import React, {useState} from "react";

type PropsTypeCreateItemForm={
    onCreateItem:(title:string)=>void;
}

export const CreateItemForm=(props:PropsTypeCreateItemForm)=> {

    const [newTitle, setNewTitle] = useState<string>('');
    const [error, setError] = useState<string | null>(null);

    const onChangeNewTitleHandler = (title: string) => {
        setError(null)
        setNewTitle(title);
    }

    const onClickCreate = () => {
        const trimTitle = newTitle.trim()
        if (trimTitle === "") {
            setError('Title is required');
            return;
        }
        props.onCreateItem(trimTitle);
        setNewTitle('');
    }
    
    const onKeyDownHandler = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter") {
            onClickCreate()
        }
    }
    
    return <div>
        <input className={error ? 'error' : ''}
               onChange={(event) => onChangeNewTitleHandler(event.currentTarget.value)}
               onKeyDown={(event) => onKeyDownHandler(event)}
               value={newTitle}/>

        <Button title={'+'} onClick={() => onClickCreate()}/>
        {error && <div className={'error-massage'}>{error}</div>}
    </div>
}