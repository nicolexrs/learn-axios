"use client";
import { useState, useEffect } from "react";
import Task from "./components/task";
import axios from "axios";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [popUp, setPopUp] = useState(false);
  const [text, setText] = useState("");
  const api = "http://localhost:4000/tasks";

  function getText(event) {
    setText(event.target.value);
  }

  function showPopUp() {
    setPopUp(true);
  }
  function hidePopUp() {
    setPopUp(false);
  }
  useEffect(() => {
    axios
      .get(api)
      .then((res) => setTasks(res.data))
      .catch((error) => console.error(error));
  }, []);
  return (
    <div className="p-8 flex flex-col gap-4">
      {tasks.map((task) => (
        <Task key={task._id} text={task.text} date={task.date} />
      ))}
      <button
        onClick={showPopUp}
        className="fixed bottom-4 right-4 text-4xl bg-black text-white rounded-full px-5 pb-4 pt-2 "
      >
        +
      </button>
      {popUp && (
        <div className="bg-black/40 fixed top-0 left-0 w-full h-screen flex items-center justify-center">
          <div className="bg-white p-4 w-100 rounded-2xl shadow-2xl flex flex-col gap-4">
            <button
              onClick={hidePopUp}
              className="text-red-600 font-bold text-3xl self-end"
            >
              x
            </button>
            <form className="flex flex-col gap-4">
              <textarea
                onChange={getText}
                value={text}
                rows={4}
                className="border shadow-2xl w-full rounded-2xl p-4"
                placeholder="Enter task...."
              />
              <button className="bg-blue-600 text-white font-bold p-3 rounded-2xl shadow-2xl hover:bg-blue-800">
                Add
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
