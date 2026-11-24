import { useState } from 'react';
import ModalForm from './components/ModalForm';
import Clock from './components/Clock';
import ModalNotification from './components/ModalNotifications';

function App() {
  const [tasks, setTasks] = useState([]);
  const [active, setActive] = useState(false);
  const [formModal, setFormModal] = useState(false);
  const [notificationModal, setNotificationModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [task, setTask] = useState(null);

  const toggleClass = () => {
    setActive(!active);
  };

  const openTaskModal = (taskToEdit = null) => {
    setTask(taskToEdit);
    setIsEditing(Boolean(taskToEdit));
    setFormModal(true);
  }

  const handleAddTask = (formData) => {
    const newTask = {
      id: Date.now(),
      title: formData.title,
      date: formData.date,
      description: formData.description
    };

    setTasks(prevItems => [...prevItems, newTask]);
  }

  const handleEditTask = (task, formData) => {
    setTasks(prevItems =>
      prevItems.map(item =>
        item.id === task.id ? {
          ...item,
          title: formData.title,
          date: formData.date,
          description: formData.description,
        } : item
      ));
  }

  const handleDelete = (id) => {
    setTasks(prevItems => prevItems.filter(item => item.id !== id));
    setNotificationModal(false);
  }

  const handleDisplayActivity = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const h = now.getHours();
    const m = now.getMinutes();

    const currentTime = `${year}-${month}-${day}T${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const findItem = tasks.find(task => task.date === currentTime);

    if (findItem) {
      setNotificationModal(true);
      setTask(findItem);
    }
  }


  return (
    <main>
      <section>
        <div className="content">
          <div className="wrapper">
            <div className={`activities-wrapper ${active ? "active" : ""}`} id="activitiesWrapper">
              <ul id="activitiesList">
                {tasks.map(task => {
                  return (
                    <li key={task.id}>
                      <p>{task?.date?.replace("T", " ")}</p>
                      <p>{task?.title}</p>
                      <div>
                        <a href="#" onClick={(event) => { event.preventDefault(); openTaskModal(task); }}><img src="/images/edit.png" alt="Edit" /></a>
                        <a href="#" onClick={(event) => { event.preventDefault(); handleDelete(task.id); }}><img src="../images/delete.png" alt="Delete" /></a>
                      </div>
                    </li>
                  )
                })}
              </ul>
              <a href="#" onClick={(event) => { event.preventDefault(); toggleClass(); }}>Activities</a>
            </div>

            <Clock tasks={tasks} handleDisplayActivity={handleDisplayActivity} />
          </div>

          <a href="#" onClick={(event) => { event.preventDefault(); openTaskModal(); }}>Add</a>
        </div>

        {formModal && <ModalForm setFormModal={setFormModal} handleEditTask={handleEditTask} handleAddTask={handleAddTask} isEditing={isEditing} task={task} />}
        {notificationModal && <ModalNotification task={task} handleDelete={handleDelete} setNotificationModal={setNotificationModal} />}
      </section>
    </main>
  )
}

export default App
