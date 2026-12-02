import student from "../datas/student";
import smile from "../datas/smile.png";
function StudentProfile() {
    function changeStatus(e) {
        let status = document.getElementById("status");

        if (status.innerText === "Online") {
            status.innerText = "Offline";
            e.target.innerText = "Switch to Online";
        } else {
            status.innerText = "Online";
            e.target.innerText = "Switch to Offline";
        }
    }

    return (
        <div>
            <img
                 src={smile}
                    width="100"
                    height="100"
                    alt="Avatar"
                    style={{ borderRadius: "50%"  }}
            />
            <h1>{student.fullName}</h1>
            <h2>{student.name}</h2>
            <p>Student Profile Card</p>
            <p>Student ID: {student.studentId}</p>

            <h3>Information</h3>
            <p>Class: {student.className}</p>
            <p>Subject: {student.subject}</p>

            <h3>Hobbies</h3>

            {student.hobbies?.map((hobby, index) => (
                <span key={index}>{hobby} </span>
            ))}

            <h3>Current Student Status</h3>
            <p id="status">Online</p>

            <button onClick={changeStatus}>
                Switch to Offline
            </button>
        </div>
    );
}

export default StudentProfile;