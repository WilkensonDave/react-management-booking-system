import { useState } from "react";
import Button from "./Button";
import style from "./AppointmentList.module.css";

function AppointmentList({ appointments, setAppointments }) {
  const [isEditingId, setIsEditing] = useState(false);
  const [EditedName, setEditedName] = useState("");
  const [EditedDate, setEditedDate] = useState("");

  function handleEdit(appointment) {
    setEditedName(appointment.name);
    setEditedDate(appointment.date);
    setIsEditing(appointment.id);
  }

  function handleSave(id) {
    setIsEditing(null);
    setAppointments((appointments) =>
      appointments.map((appointment) =>
        appointment.id === id
          ? { ...appointment, name: EditedName, date: EditedDate }
          : appointment,
      ),
    );
  }

  function handleDelete(id) {
    const newAppointmentList = appointments.filter(
      (appointment) => appointment.id != id,
    );

    setAppointments(newAppointmentList);
  }

  function handleClearAppointments() {
    setAppointments([]);
  }
  return (
    <div>
      <h1>Appointment List</h1>
      <table className={style.appointments}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Date</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {appointments.map((appointment) => (
            <tr key={appointment.id}>
              <td>{appointment.id}</td>
              <td>
                {isEditingId === appointment.id ? (
                  <input
                    value={EditedName}
                    type="text"
                    onChange={(e) => setEditedName(e.target.value)}
                  />
                ) : (
                  appointment.name
                )}
              </td>
              <td>
                {isEditingId === appointment.id ? (
                  <input
                    value={EditedDate}
                    type="date"
                    onChange={(e) => setEditedDate(e.target.value)}
                  />
                ) : (
                  appointment.date
                )}
              </td>
              <td>
                {isEditingId === appointment.id ? (
                  <Button onClick={() => handleSave(appointment.id)}>
                    Save
                  </Button>
                ) : (
                  <>
                    <Button onClick={() => handleEdit(appointment)}>
                      Edit
                    </Button>
                    <Button onClick={() => handleDelete(appointment.id)}>
                      Delete
                    </Button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {appointments.length ? (
        <Button onClick={handleClearAppointments}>
          Clear All Appointments
        </Button>
      ) : (
        ""
      )}
    </div>
  );
}

export default AppointmentList;
