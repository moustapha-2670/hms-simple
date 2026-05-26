let patients = JSON.parse(localStorage.getItem("patients")) || [];

function savePatients() {

    localStorage.setItem(
        "patients",
        JSON.stringify(patients)
    );
}

function updateDashboard() {

    document.getElementById("totalPatients")
        .innerText = patients.length;

    document.getElementById("appointmentCount")
        .innerText = patients.length;
}

function displayPatients(data = patients) {

    const patientList =
        document.getElementById("patientList");

    patientList.innerHTML = "";

    data.forEach((patient, index) => {

        patientList.innerHTML += `

        <tr>

            <td>${patient.id}</td>

            <td>${patient.name}</td>

            <td>${patient.age}</td>

            <td>${patient.gender}</td>

            <td>${patient.phone}</td>

            <td>${patient.disease}</td>

            <td>${patient.doctor}</td>

            <td>${patient.date}</td>

            <td>${patient.time}</td>

            <td>

                <button class="edit-btn"
                onclick="editPatient(${index})">

                    Edit

                </button>

                <button class="delete-btn"
                onclick="deletePatient(${index})">

                    Delete

                </button>

            </td>

        </tr>

        `;
    });

    updateDashboard();
}

function addPatient() {

    const patient = {

        id: Date.now(),

        name:
            document.getElementById("patientName").value,

        age:
            document.getElementById("patientAge").value,

        gender:
            document.getElementById("patientGender").value,

        phone:
            document.getElementById("patientPhone").value,

        disease:
            document.getElementById("disease").value,

        doctor:
            document.getElementById("doctorName").value,

        date:
            document.getElementById("appointmentDate").value,

        time:
            document.getElementById("appointmentTime").value
    };

    if (Object.values(patient).includes("")) {

        alert("Fill all fields");

        return;
    }

    patients.push(patient);

    savePatients();

    displayPatients();

    clearInputs();
}

function clearInputs() {

    document.getElementById("patientName").value = "";

    document.getElementById("patientAge").value = "";

    document.getElementById("patientGender").value = "";

    document.getElementById("patientPhone").value = "";

    document.getElementById("disease").value = "";

    document.getElementById("doctorName").value = "";

    document.getElementById("appointmentDate").value = "";

    document.getElementById("appointmentTime").value = "";
}

function deletePatient(index) {

    if (confirm("Delete patient ?")) {

        patients.splice(index, 1);

        savePatients();

        displayPatients();
    }
}

function editPatient(index) {

    const patient = patients[index];

    const newName =
        prompt("Patient Name", patient.name);

    const newAge =
        prompt("Age", patient.age);

    const newGender =
        prompt("Gender", patient.gender);

    const newPhone =
        prompt("Phone", patient.phone);

    const newDisease =
        prompt("Disease", patient.disease);

    const newDoctor =
        prompt("Doctor", patient.doctor);

    const newDate =
        prompt("Date", patient.date);

    const newTime =
        prompt("Time", patient.time);

    if (
        newName &&
        newAge &&
        newGender &&
        newPhone &&
        newDisease &&
        newDoctor &&
        newDate &&
        newTime
    ) {

        patients[index] = {

            ...patient,

            name: newName,

            age: newAge,

            gender: newGender,

            phone: newPhone,

            disease: newDisease,

            doctor: newDoctor,

            date: newDate,

            time: newTime
        };

        savePatients();

        displayPatients();
    }
}

function searchPatient() {

    const value =
        document.getElementById("searchInput")
            .value
            .toLowerCase();

    const filtered =
        patients.filter(patient =>

            patient.name
                .toLowerCase()
                .includes(value)

        );

    displayPatients(filtered);
}

function showSection(sectionId) {

    document.getElementById("dashboardSection")
        .style.display = "none";

    document.getElementById("patientSection")
        .style.display = "none";

    document.getElementById("appointmentSection")
        .style.display = "none";

    document.getElementById(sectionId)
        .style.display = "block";
}

displayPatients();
let appointments =
    JSON.parse(localStorage.getItem("appointments"))
    || [];

function saveAppointments() {

    localStorage.setItem(
        "appointments",
        JSON.stringify(appointments)
    );
}

function displayAppointments() {

    const table =
        document.getElementById("appointmentTable");

    table.innerHTML = "";

    appointments.forEach((appointment, index) => {

        table.innerHTML += `

        <tr>

            <td>${appointment.id}</td>

            <td>${appointment.patient}</td>

            <td>${appointment.doctor}</td>

            <td>${appointment.date}</td>

            <td>${appointment.time}</td>

            <td>

                <button class="edit-btn"
                onclick="editAppointment(${index})">

                    Edit

                </button>

                <button class="delete-btn"
                onclick="deleteAppointment(${index})">

                    Delete

                </button>

            </td>

        </tr>

        `;
    });
}

function addAppointment() {

    const appointment = {

        id: Date.now(),

        patient:
            document.getElementById("appointmentPatient").value,

        doctor:
            document.getElementById("appointmentDoctor").value,

        date:
            document.getElementById("appointmentDate2").value,

        time:
            document.getElementById("appointmentTime2").value
    };

    if (Object.values(appointment).includes("")) {

        alert("Fill all fields");

        return;
    }

    appointments.push(appointment);

    saveAppointments();

    displayAppointments();

    clearAppointmentInputs();
}

function clearAppointmentInputs() {

    document.getElementById("appointmentPatient").value = "";

    document.getElementById("appointmentDoctor").value = "";

    document.getElementById("appointmentDate2").value = "";

    document.getElementById("appointmentTime2").value = "";
}

function deleteAppointment(index) {

    if (confirm("Delete appointment ?")) {

        appointments.splice(index, 1);

        saveAppointments();

        displayAppointments();
    }
}

function editAppointment(index) {

    const appointment = appointments[index];

    const newPatient =
        prompt("Patient", appointment.patient);

    const newDoctor =
        prompt("Doctor", appointment.doctor);

    const newDate =
        prompt("Date", appointment.date);

    const newTime =
        prompt("Time", appointment.time);

    if (newPatient && newDoctor && newDate && newTime) {

        appointments[index] = {

            ...appointment,

            patient: newPatient,

            doctor: newDoctor,

            date: newDate,

            time: newTime
        };

        saveAppointments();

        displayAppointments();
    }
}

displayAppointments();