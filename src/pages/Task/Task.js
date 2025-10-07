import './Task.css';
import { useBrowser } from '../../context/browser-context';
import { useEffect, Fragment, useState } from 'react';
import { quotes } from '../../db/quotes'
import { Todo } from '../../components/Todo/Todo';

const index = Math.floor(Math.random() * quotes.length);
const quote = quotes[index].quote;


export const Task = () => {

  const [isChecked, setIsChecked] = useState(false);

  const [isTodoOpen, setIsTodoOpen] = useState(false)

  const { name, time, message, task, browserDispatch } = useBrowser();

  useEffect(() => {
    const userTask = localStorage.getItem('task');
    browserDispatch({
      type: 'TASK',
      payload: userTask,
    })
    if (new Date().getDate() !== Number(localStorage.getItem('date'))) {
      localStorage.removeItem('task');
      localStorage.removeItem('date');
      localStorage.removeItem('check-status');
    }
  }, [])

  useEffect(() => {
    const checkStatus = localStorage.getItem('check-status');
    checkStatus === "true" ? setIsChecked(true) : setIsChecked(false);
  }, [])

  useEffect(() => {
    getCurrentTime();
  }, [time])

  const getCurrentTime = () => {
    const today = new Date();
    const hours = today.getHours();
    const minutes = today.getMinutes();

    const hour = hours < 10 ? `0${hours}` : hours;
    const minute = minutes < 10 ? `0${minutes}` : minutes;

    const currenTime = `${hour}:${minute}`
    setTimeout(getCurrentTime, 1000);

    browserDispatch({
      type: 'TIME',
      payload: currenTime,
    })

    browserDispatch({
      type: 'MESSAGE',
      payload: hours,
    })

  }

  const handleTaskInputChange = (event) => {
    if (event.key === 'Enter' && event.target.value.length > 0) {
      browserDispatch({
        type: 'TASK',
        payload: event.target.value,
      })

      localStorage.setItem('task', event.target.value);
      localStorage.setItem('date', new Date().getDate());
    }
  }

  const handleAddTaskClick = (event) => {
    event.preventDefault();
  }

  const handleTaskCompleted = (event) => {
    if (event.target.checked) {
      setIsChecked(isChecked => !isChecked)
    } else {
      setIsChecked(isChecked => !isChecked)
    }
    localStorage.setItem('check-status', !isChecked);
  }

  const handleClearClick = (event) => {
    browserDispatch({
      type: 'CLEAR',
      payload: event.target.value,
    })
    setIsChecked(false);
    localStorage.removeItem('task');
    localStorage.removeItem('check-status');
  }

  const handleTodoClick = () => {
    setIsTodoOpen(isTodoOpen => !isTodoOpen);
  }

  return (
    <div className="task-container d-flex direction-column align-center gap">
      <span className="time">{time}</span>
      <span className="message">{message}, {name}</span>
      {name !== null && task === null ? (
        <Fragment>
          <span className="heading-3 focus-question">
            What is your main focus for today?
          </span>

          <form
            className="d-flex direction-column task-input"
            onSubmit={handleAddTaskClick}
          >
            <input
              required
              value={task}
              className="input form-input"
              onKeyDown={handleTaskInputChange}
            />
          </form>
        </Fragment>
      ) : (
        <div className="user-task-container d-flex direction-column align-center gap">
          <span className="heading-2">Today's Focus</span>
          <div className="d-flex align-center justify-center">
            <label className={`${isChecked ? 'strike-through' : ''} heading-3 d-flex align-center gap-sm cursor`} htmlFor="input-check">
              <input
                type="checkbox"
                className="check cursor"
                id="input-check"
                onChange={handleTaskCompleted}
                checked={isChecked}
              />
              {task}
            </label>
            <button class="button cursor" onClick={handleClearClick}>
              <span class="material-icons-outlined">clear</span>
            </button>
          </div>
        </div>
      )}
      <div className='quote-container absolute bottom-0 d-flex align-center justify-center topmargin'>
        <span className='heading-3'>{quote}</span>
      </div>
      {isTodoOpen && <Todo />}
      <div className="todo-box absolute">
        <button className="button todo-btn cursor" onClick={handleTodoClick}>ToDo</button>
      </div>
    </div>
  );
}