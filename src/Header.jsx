import { useState } from "react";
import Button from "./Button";
import AppointmentList from "./AppointmentList";
import style from "./Header.module.css";

function Header() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [appointments, setAppointments] = useState([]);

  function handleAddAppointment() {
    const newAppointment = {
      id: Date.now(),
      name,
      date,
    };
    setAppointments((appointments) => [...appointments, newAppointment]);
    setDate("");
    setName("");
  }

  return (
    <div className={style.header}>
      <h1>My appointment Management System</h1>
      <div className={style.labelsDiv}>
        <div>
          <label htmlFor="name">Full Name:</label>
          <input
            placeholder="Enter Your full name"
            type="text"
            id="name"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>
        <div>
          <label htmlFor="date">Appointment Date:</label>
          <input
            type="date"
            placeholder="dd mm yyy"
            id="date"
            onChange={(e) => setDate(e.target.value)}
            value={date}
          />
        </div>
        <Button onClick={handleAddAppointment} style={style}>
          Add Appointment
        </Button>
        {appointments.length ? (
          <AppointmentList
            appointments={appointments}
            setAppointments={setAppointments}
          />
        ) : (
          <h2>No appointment has been added yet.</h2>
        )}
      </div>
    </div>
  );
}

export default Header;
