import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import AddTask from "../components/Dashboard/AddTask";
import StackTitle from "../components/Dashboard/StackTitle";
import YetToStart from "../components/Dashboard/YetToStart";
import InProgress from "../components/Dashboard/InProgress";
import Completed from "../components/Dashboard/Completed";
import axios from "axios";
import EditTask from "../components/Dashboard/EditTask";

const Dashboard = () => {
  const [AddTaskDiv, setAddTaskDiv] = useState("hidden");

  const [Tasks, setTasks] = useState();
  const [EditTaskDiv, setEditTaskDiv] = useState("hidden");

  const [EditTaskId, setEditTaskId] = useState();

  useEffect(() => {
    const fetUserDetails = async () => {
      try {
        const res = await axios.get(
          "http://localhost:1000/api/v1/userDetails",
          {
            withCredentials: true,
          }
        );
        setTasks(res.data.tasks);
      } catch (error) {
        console.log(error);
      }
    };
    fetUserDetails();
    if(window.sessionStorage.getItem("editTaskId"))
    {
      setEditTaskDiv("block");
      setEditTaskId(window.sessionStorage.getItem("editTaskId"))
    }
  }, [AddTaskDiv]);
 // console.log(Tasks);

  return (
    <div className="w-full relative">
      <div className="bg-white">
        <Header setAddTaskDiv={setAddTaskDiv} />
      </div>

      <div className="px-12 py-4 flex gap-12 bg-zinc-100 min-h[89vh] mx-h-auto">
        <div className="w-1/3">
          <StackTitle title={" Yet To Start"} />
          <div className="py-2">
           {Tasks && <YetToStart task = {Tasks[0].yetToStart} /> } 
           
          </div>
        </div>

        <div className="w-1/3">
          <StackTitle title={"In Progress"} />
          <div className="py-2">
           {Tasks && <InProgress  task = {Tasks[1].inProgress} /> } 
          </div>
        </div>

        <div className="w-1/3">
          <StackTitle title={" Completed"} />
          <div className="py-2">
          {Tasks && <Completed  task = {Tasks[2].completed} /> } 
          </div>
        </div>
      </div>

      {/*----------------------------*/}
      <div
        className={`w-full ${AddTaskDiv} h-screen fixed top-0 left-0 bg-zinc-800 opacity-85`}
      ></div>
      <div
        className={`w-full ${AddTaskDiv} h-screen fixed top-0 left-0 flex items-center justify-center z-50`}
      >
        <AddTask setAddTaskDiv={setAddTaskDiv} />
      </div>

       <div
        className={`w-full ${EditTaskDiv} h-screen fixed top-0 left-0 bg-zinc-800 opacity-85`}
      ></div>
      <div
        className={`w-full ${EditTaskDiv} h-screen fixed top-0 left-0 flex items-center justify-center z-50`}
      >
        <EditTask EditTaskId={EditTaskId} setEditTaskDiv={setEditTaskDiv} />
      </div>
    </div>
  );
};

export default Dashboard;
