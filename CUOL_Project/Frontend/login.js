import axios from "https://cdn.skypack.dev/axios";

let currentUser = null;

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("loginBtn").addEventListener("click", handleLogin);
  window.togglePassword = togglePassword;
  window.showAttendance = showAttendance;
  window.showApplyLeave = showApplyLeave;
  window.showMarkAttendance = showMarkAttendance;
  window.showPendingLeaves = showPendingLeaves;
  window.submitAttendance = submitAttendance;
  window.submitLeave = submitLeave;
  window.approveLeave = approveLeave;
  window.rejectLeave = rejectLeave;
});

function togglePassword() {
  const pwd = document.getElementById("password");
  const icon = document.querySelector(".toggle-password");
  if (pwd.type === "password") {
    pwd.type = "text";
    icon.textContent = "👈";
  } else {
    pwd.type = "password";
    icon.textContent = "👁️";
  }
}

async function handleLogin() {
  const username = document.getElementById("username").value; // Corrected from email
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;
  const output = document.getElementById("output");

  if (!username || !password || !role) {
    output.innerText = "Please fill all fields!";
    return;
  }

  try {
    const res = await axios.post("http://localhost:3000/login", {
      username, // Corrected from 'email'
      password,
      role
    });

    if (res.data.success) {
      currentUser = res.data.user;
      output.innerText = "Login successful!";
      showAfterLogin();
    } else {
      output.innerText = "Login failed!";
    }
  } catch (err) {
    output.innerText = "Login failed: " + (err.response?.data?.message || err.message);
    console.error("Login error:", err);
  }
}

function showAfterLogin() {
  document.getElementById("afterLogin").style.display = "block";
  document.getElementById("userName").innerText = currentUser.name;
  document.getElementById("userRole").innerText = currentUser.role;
  if (currentUser.role === "student") {
    document.getElementById("studentActions").style.display = "block";
  }
  if (currentUser.role === "teacher") {
    document.getElementById("teacherActions").style.display = "block";
  }
}

function showAttendance() {
  const actionArea = document.getElementById("actionArea");
  actionArea.innerHTML = `<h4>Attendance Records</h4>`;
  axios.get(`http://localhost:3000/attendance/${currentUser.id}`)
    .then(res => {
      if (res.data.success) {
        res.data.attendance.forEach(row => {
          actionArea.innerHTML += `<p>${row.date} - ${row.status}</p>`;
        });
      }
    })
    .catch(err => {
      actionArea.innerText = "Error loading attendance.";
    });
}

function showApplyLeave() {
  const actionArea = document.getElementById("actionArea");
  actionArea.innerHTML = `
    <h4>Apply for Leave</h4>
    Start Date: <input id="startDate" type="date"><br>
    End Date: <input id="endDate" type="date"><br>
    Reason: <input id="reason" type="text"><br>
    <button onclick="submitLeave()">Submit</button>
    <p id="leaveOutput"></p>
  `;
}

function submitLeave() {
  const start_date = document.getElementById("startDate").value;
  const end_date = document.getElementById("endDate").value;
  const reason = document.getElementById("reason").value;
  const output = document.getElementById("leaveOutput");

  axios.post("http://localhost:3000/leave/apply", {
    student_id: currentUser.id,
    start_date,
    end_date,
    reason
  })
  .then(res => {
    output.innerText = "Leave request submitted!";
  })
  .catch(err => {
    output.innerText = "Error submitting leave.";
  });
}

function showMarkAttendance() {
  const actionArea = document.getElementById("actionArea");
  actionArea.innerHTML = `
    <h4>Mark Attendance</h4>
    Student ID: <input id="studentId" type="number"><br>
    Date: <input id="date" type="date"><br>
    Status: <select id="status">
      <option value="present">Present</option>
      <option value="absent">Absent</option>
      <option value="leave">Leave</option>
    </select><br>
    <button onclick="submitAttendance()">Submit</button>
    <p id="attendanceOutput"></p>
  `;
}

function submitAttendance() {
  const student_id = document.getElementById("studentId").value;
  const date = document.getElementById("date").value;
  const status = document.getElementById("status").value;
  const output = document.getElementById("attendanceOutput");

  axios.post("http://localhost:3000/attendance/mark", {
    student_id,
    date,
    status
  })
  .then(res => {
    output.innerText = "Attendance marked successfully!";
  })
  .catch(err => {
    output.innerText = "Error marking attendance.";
  });
}

function showPendingLeaves() {
  const actionArea = document.getElementById("actionArea");
  actionArea.innerHTML = `<h4>Pending Leaves</h4>`;
  axios.get("http://localhost:3000/leave/pending")
    .then(res => {
      if (res.data.success) {
        res.data.leaves.forEach(leave => {
          actionArea.innerHTML += `
            <p>
              ${leave.student_name}: ${leave.start_date} to ${leave.end_date} - ${leave.reason}
              <button onclick="approveLeave(${leave.id})">Approve</button>
              <button onclick="rejectLeave(${leave.id})">Reject</button>
            </p>`;
        });
      }
    })
    .catch(err => {
      actionArea.innerText = "Error loading pending leaves.";
    });
}

function approveLeave(id) {
  axios.patch(`http://localhost:3000/leave/${id}/approve`, { status: "approved" })
    .then(res => {
      alert("Leave approved");
      showPendingLeaves();
    })
    .catch(err => {
      alert("Error updating leave");
    });
}

function rejectLeave(id) {
  axios.patch(`http://localhost:3000/leave/${id}/approve`, { status: "rejected" })
    .then(res => {
      alert("Leave rejected");
      showPendingLeaves();
    })
    .catch(err => {
      alert("Error updating leave");
    });
}
