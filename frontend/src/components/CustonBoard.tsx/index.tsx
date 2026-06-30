import { useState } from "react";
import { initialData } from "./data";
import type { KanbanData } from "./data";
import {
  DragDropContext,
  Droppable,
  Draggable,
  type DropResult,
} from "@hello-pangea/dnd";

const CustomBoard = () => {
  const [data, setData] = useState<KanbanData>(initialData);
  const [inputValues, setInputValues] = useState<{ [key: string]: string }>({});

  // ✅ ADD TASK
  const addTask = (columnId: string) => {
    const value = inputValues[columnId];
    if (!value) return;

    const newTaskId = "task-" + Date.now();

    const newTask = {
      id: newTaskId,
      title: value,
    };

    const column = data.columns[columnId];

    const newColumn = {
      ...column,
      taskIds: [...column.taskIds, newTaskId],
    };

    setData({
      ...data,
      tasks: {
        ...data.tasks,
        [newTaskId]: newTask,
      },
      columns: {
        ...data.columns,
        [columnId]: newColumn,
      },
    });

    setInputValues({ ...inputValues, [columnId]: "" });
  };

  // ✅ DELETE TASK
  const deleteTask = (columnId: string, taskId: string) => {
    const column = data.columns[columnId];

    const newTaskIds = column.taskIds.filter((id) => id !== taskId);

    const newTasks = { ...data.tasks };
    delete newTasks[taskId];

    setData({
      ...data,
      tasks: newTasks,
      columns: {
        ...data.columns,
        [columnId]: {
          ...column,
          taskIds: newTaskIds,
        },
      },
    });
  };

  // ✅ DRAG LOGIC
  const onDragEnd = (result: DropResult) => {
    const { source, destination, draggableId } = result;

    if (!destination) return;

    const start = data.columns[source.droppableId];
    const end = data.columns[destination.droppableId];

    // same column
    if (start === end) {
      const newTaskIds = Array.from(start.taskIds);
      newTaskIds.splice(source.index, 1);
      newTaskIds.splice(destination.index, 0, draggableId);

      const newColumn = { ...start, taskIds: newTaskIds };

      setData({
        ...data,
        columns: {
          ...data.columns,
          [newColumn.id]: newColumn,
        },
      });

      return;
    }

    // different column
    const startTaskIds = Array.from(start.taskIds);
    startTaskIds.splice(source.index, 1);

    const endTaskIds = Array.from(end.taskIds);
    endTaskIds.splice(destination.index, 0, draggableId);

    setData({
      ...data,
      columns: {
        ...data.columns,
        [start.id]: { ...start, taskIds: startTaskIds },
        [end.id]: { ...end, taskIds: endTaskIds },
      },
    });
  };
  console.log("Data", data);
  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
        {data.columnOrder.map((columnId) => {
          const column = data.columns[columnId];
          const tasks = column.taskIds.map((id) => data.tasks[id]);

          return (
            <Droppable droppableId={column.id} key={column.id}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    // background: "#f4f5f7",
                    background: "skyblue",

                    padding: "10px",
                    width: "250px",
                    borderRadius: "8px",
                  }}
                >
                  {/* //backlog, inProgress , DOne */}
                  <h3>{column.title}</h3>
                  {/* ADD TASK UI */}
                  <input
                    placeholder="Add task..."
                    value={inputValues[column.id] || ""}
                    onChange={(e) =>
                      setInputValues({
                        ...inputValues,
                        [column.id]: e.target.value,
                      })
                    }
                  />
                  <button onClick={() => addTask(column.id)}>Add</button>
                  <> {console.log("columns****", column)}</>
                  {tasks.map((task, index) => (
                    <Draggable
                      key={task.id}
                      draggableId={task.id}
                      index={index}
                    >
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          style={{
                            background: "white",
                            padding: "10px",
                            marginTop: "10px",
                            borderRadius: "5px",
                            ...provided.draggableProps.style,
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                            }}
                          >
                            <span>{task.title}</span>
                            <button
                              onClick={() => deleteTask(column.id, task.id)}
                            >
                              X
                            </button>
                          </div>
                        </div>
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          );
        })}
      </div>
    </DragDropContext>
  );
};

export default CustomBoard;
