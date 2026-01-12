import {FilterTypeTasks, TaskType, ToDoListType} from "./App.tsx";
import {Button} from "./Button.tsx";
import React, {useState} from "react";
import {CreateItemForm} from "./CreateItemForm.tsx";
import {EditableSpan} from "./EditableSpan.tsx";

type PropsTypeToDoListItem = {

    toDoList:ToDoListType;
    tasks: TaskType[];
    date?: string;
    deleteTask: (toDoID: string, taskID: string) => void;
    changeFilter: (toDoList:string, filter: FilterTypeTasks) => void;
    createTask: (toDoID: string, title: string) => void;
    changeTaskStatus: (toDoID: string, taskId: string, isDone: boolean) => void;
    deleteToDoList:(toDoId:string)=>void;
};

export const ToDoListItem = (props: PropsTypeToDoListItem) => {

    const [isEditModeTitle, setIsEditModeTitle] = useState(false)

    const onChangeCheckboxHandler = (id: string, event: React.ChangeEvent<HTMLInputElement>) => {
        props.changeTaskStatus(props.toDoList.id, id, event.currentTarget.checked);
    }

    const onChangeFilter=(filter:FilterTypeTasks) => {
        props.changeFilter(props.toDoList.id, filter);
    }

    const deleteToDoListHandler=()=>{
        props.deleteToDoList(props.toDoList.id);
    }

    const createTaskHandler=(title:string)=>{
        props.createTask(props.toDoList.id, title);
    }

    const editTitle=()=>{

    }

    return <div>
        <div className={'container'}>
            <h3>{props.toDoList.title}</h3>
            <Button onClick={deleteToDoListHandler} title={'x'}/>
        </div>

        <CreateItemForm onCreateItem={createTaskHandler} />

        {props.tasks.length > 0 ? (
            <ul>
                {props.tasks.map(task => {
                    return <li key={task.id} className={task.isDone ? 'is-done' : ''}>
                        <input type="checkbox"
                               onChange={(event) => onChangeCheckboxHandler(task.id, event)}
                               checked={task.isDone}/>
                        <EditableSpan value={task.title}/>
                        <Button onClick={() => props.deleteTask(props.toDoList.id, task.id)} title={'x'}/>
                    </li>
                })}
            </ul>
        ) : (
            <p>Тасок нету</p>
        )}

        <div>
            <Button className={props.toDoList.filter === 'All' ? 'active-filter' : ''} title={'All'}
                    onClick={() => onChangeFilter('All')}/>
            <Button className={props.toDoList.filter === 'Active' ? 'active-filter' : ''} title={'Active'}
                    onClick={() => onChangeFilter('Active')}/>
            <Button className={props.toDoList.filter === 'Completed' ? 'active-filter' : ''} title={'Completed'}
                    onClick={() => onChangeFilter('Completed')}/>
        </div>
        <div>{props.date}</div>
    </div>
}