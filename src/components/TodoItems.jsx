import React from 'react'
import { useTodos } from '../context/TodoContext'
import { FaRegTrashAlt } from 'react-icons/fa';
import TodoForms from './TodoForm';

const style =  {
  li: `flex justify-between bg-slate-200 p-4 my-2 capitalize`,
  liCompleted:`flex justify-between bg-slate-400 p-4 my-2 capitalize`,
  row: `flex`,
  text: `ml-2 cursor-pointer`,
  textCompleted: `ml-2 cursor-pointer line-through`,
  button: `cursor-pointer flex items-center`,
}

const TodoItems = ({ todo }) => {
  const { toggleComplete, deleteTodo, editingTodoId, setEditingTodoId } = useTodos();


  if (editingTodoId === todo.id) {
    return (
      <li className={style.li}>
       <TodoForms todoToEdit={todo} />
      </li>
    )
  }
    
  return (
      <li className={todo.completed ? style.liCompleted : style.li}>
        <div className={style.row}>
            <input 
            type="checkbox"
            onChange={() => toggleComplete(todo)}
            checked={todo.completed}
          />
          <p onClick={() => toggleComplete(todo)} className={todo.completed ? style.textCompleted : style.text}>
            {todo.text}
          </p>
        </div>
        

          <div className='flex items-center'>
            <button onClick={() => setEditingTodoId(todo.id)} className='mr-3'>
              <Fapen />
            </button>
            <button onClick={() => deleteTodo(todo.id)}>
              {<FaRegTrashAlt />}
            </button>
          </div>
      </li>
  )
}

export default TodoItems