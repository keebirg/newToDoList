import './App.css'
import {ToDoListItem} from "./ToDoListItem.tsx";
import {useState} from "react";
import {v1} from "uuid";
import {CreateItemForm} from "./CreateItemForm.tsx";



export type ToDoListType = {
    id: string;
    title: string;
    filter: FilterTypeTasks;
}

export type TaskType = {
    id: string;
    title: string;
    isDone: boolean;
};

export type TasksType={
    [key: string]: TaskType[];
}

export type FilterTypeTasks = "All" | "Active" | "Completed";


export const App = () => {

    const toDoId1=v1();
    const toDoId2=v1();


    const [toDoLists, setToDoList] = useState<ToDoListType[]>([
        {id: toDoId1, title: 'todo1', filter: "All"},
        {id: toDoId2, title: 'todo2', filter: "Active"},
    ]);

    const [tasks, setTasks] = useState<TasksType>({
        [toDoId1]: [
            {id: v1(), title: 'HTML&CSS', isDone: true},
            {id: v1(), title: 'JS', isDone: true},
            {id: v1(), title: 'ReactJS', isDone: false},
            {id: v1(), title: 'Redux', isDone: false},
        ],

        [toDoId2]: [
            {id: v1(), title: 'HTML&CSS', isDone: true},
            {id: v1(), title: 'JS', isDone: true},
            {id: v1(), title: 'ReactJS', isDone: false},
            {id: v1(), title: 'Redux', isDone: false},
        ]

    });



    const deleteTask = (toDoID: string, taskId: string) => {
        setTasks({...tasks, [toDoID]: tasks[toDoID].filter(task => task.id != taskId)});

    }

    const changeFilter = (toDoID:string, filter: FilterTypeTasks) => {
        setToDoList(toDoLists.map(toDoLost => toDoLost.id === toDoID ? {...toDoLost, filter} : toDoLost));
    }

    const changeTaskStatus = (toDoID: string, taskId: string, isDone: boolean) => {
        setTasks({...tasks, [toDoID]: tasks[toDoID].map(task => task.id == taskId ? {...task, isDone} : task)});
    }

    const createTask = (toDoID: string, title: string) => {
        let newTask: TaskType = {id: v1(), title, isDone: false};
        setTasks({...tasks, [toDoID]:[...tasks[toDoID], newTask ]});
    }

    const deleteToDoList=(toDoId:string)=>{
        setToDoList(toDoLists.filter((toDoList)=>toDoList.id != toDoId));
        delete tasks[toDoId];
    }

    const createToDoList=(title:string)=>{
        let newToDoList:ToDoListType={id:v1(), title, filter: 'All'};
        setToDoList([...toDoLists, newToDoList])
        setTasks({...tasks, [newToDoList.id]:[]})
    }

    return (
        <div className="app">
            <CreateItemForm onCreateItem={createToDoList}/>
            {toDoLists.map((toDoList) => {

                let filteredTasks = tasks[toDoList.id];
                if (toDoList.filter === "Active") filteredTasks = tasks[toDoList.id].filter((task) => !task.isDone);
                if (toDoList.filter === "Completed") filteredTasks = tasks[toDoList.id].filter((task) => task.isDone);

                return <ToDoListItem key={toDoList.id}
                    toDoList={toDoList}
                    tasks={filteredTasks}
                    deleteTask={deleteTask}
                    changeFilter={changeFilter}
                    createTask={createTask}
                    changeTaskStatus={changeTaskStatus}
                    deleteToDoList={deleteToDoList}/>
            })}

        </div>
    )
}


