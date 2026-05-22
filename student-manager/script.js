// ======================
// DOM
// ======================

const btnAdd = document.getElementById("btnAdd");
const btnClose = document.getElementById("btnClose");

const modal = document.getElementById("studentModal");

const studentForm = document.getElementById("studentForm");

const studentTableBody = document.getElementById("studentTableBody");

const totalStudents = document.getElementById("totalStudents");
const avgScore = document.getElementById("avgScore");

const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");

const message = document.getElementById("message");

// INPUT

const studentIdInput = document.getElementById("studentId");
const fullNameInput = document.getElementById("fullName");
const birthDateInput = document.getElementById("birthDate");
const classNameInput = document.getElementById("className");
const averageScoreInput = document.getElementById("averageScore");
const emailInput = document.getElementById("email");

// ERROR

const idError = document.getElementById("idError");
const nameError = document.getElementById("nameError");
const birthError = document.getElementById("birthError");
const classError = document.getElementById("classError");
const scoreError = document.getElementById("scoreError");
const emailError = document.getElementById("emailError");

// ======================
// DATA
// ======================

let students = JSON.parse(localStorage.getItem("students")) || [];

let editIndex = -1;

// ======================
// FUNCTIONS
// ======================

function saveStudents(){

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}

function openModal(){

    modal.classList.remove("hidden");
}

function closeModal(){

    modal.classList.add("hidden");
}

function resetForm(){

    studentForm.reset();

    clearErrors();

    editIndex = -1;

    formTitle.innerText = "Thêm Sinh Viên";

    submitBtn.innerText = "Lưu Sinh Viên";
}

function clearErrors(){

    idError.innerText = "";
    nameError.innerText = "";
    birthError.innerText = "";
    classError.innerText = "";
    scoreError.innerText = "";
    emailError.innerText = "";
}

function showMessage(text){

    message.innerText = text;

    setTimeout(() => {

        message.innerText = "";

    }, 3000);
}

function renderStudents(){

    if(students.length === 0){

        studentTableBody.innerHTML = `
            <tr>
                <td colspan="7">
                    Chưa có sinh viên
                </td>
            </tr>
        `;

        return;
    }

    let html = "";

    students.forEach((student, index) => {

        html += `
            <tr>

                <td>${student.id}</td>

                <td>${student.name}</td>

                <td>${student.birth}</td>

                <td>${student.className}</td>

                <td>${student.score}</td>

                <td>${student.email}</td>

                <td>

                    <button
                        class="action-btn edit-btn"
                        onclick="editStudent(${index})"
                    >
                        Sửa
                    </button>

                    <button
                        class="action-btn delete-btn"
                        onclick="deleteStudent(${index})"
                    >
                        Xóa
                    </button>

                </td>

            </tr>
        `;
    });

    studentTableBody.innerHTML = html;
}

function updateStatistics(){

    totalStudents.innerText = students.length;

    if(students.length === 0){

        avgScore.innerText = 0;

        return;
    }

    let total = 0;

    students.forEach(student => {

        total += Number(student.score);
    });

    let average = total / students.length;

    avgScore.innerText = average.toFixed(2);
}

function validateForm(){

    clearErrors();

    let isValid = true;

    // ID

    const idPattern = /^SV\d{3}$/;

    if(studentIdInput.value.trim() === ""){

        idError.innerText =
            "Không được để trống mã SV";

        isValid = false;
    }
    else if(!idPattern.test(studentIdInput.value)){

        idError.innerText =
            "Mã phải dạng SV001";

        isValid = false;
    }

    // TRÙNG MÃ

    const isDuplicate = students.some(
        (student, index) => {

            return (
                student.id === studentIdInput.value &&
                index !== editIndex
            );
        }
    );

    if(isDuplicate){

        idError.innerText =
            "Mã sinh viên đã tồn tại";

        isValid = false;
    }

    // NAME

    if(fullNameInput.value.trim() === ""){

        nameError.innerText =
            "Không được để trống họ tên";

        isValid = false;
    }

    // DATE

    if(birthDateInput.value === ""){

        birthError.innerText =
            "Vui lòng chọn ngày sinh";

        isValid = false;
    }

    // CLASS

    if(classNameInput.value.trim() === ""){

        classError.innerText =
            "Không được để trống lớp";

        isValid = false;
    }

    // SCORE

    const score = Number(
        averageScoreInput.value
    );

    if(
        averageScoreInput.value === ""
    ){

        scoreError.innerText =
            "Không được để trống điểm";

        isValid = false;
    }
    else if(score < 0 || score > 10){

        scoreError.innerText =
            "Điểm phải từ 0 đến 10";

        isValid = false;
    }

    // EMAIL

    const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(emailInput.value.trim() === ""){

        emailError.innerText =
            "Không được để trống email";

        isValid = false;
    }
    else if(
        !emailPattern.test(emailInput.value)
    ){

        emailError.innerText =
            "Email không hợp lệ";

        isValid = false;
    }

    return isValid;
}

function editStudent(index){

    const student = students[index];

    studentIdInput.value = student.id;
    fullNameInput.value = student.name;
    birthDateInput.value = student.birth;
    classNameInput.value = student.className;
    averageScoreInput.value = student.score;
    emailInput.value = student.email;

    editIndex = index;

    formTitle.innerText =
        "Cập Nhật Sinh Viên";

    submitBtn.innerText =
        "Cập Nhật";

    openModal();
}

function deleteStudent(index){

    const confirmDelete = confirm(
        "Bạn có chắc muốn xóa?"
    );

    if(!confirmDelete){

        return;
    }

    students.splice(index, 1);

    saveStudents();

    renderStudents();

    updateStatistics();

    showMessage(
        "Xóa sinh viên thành công"
    );
}

// ======================
// EVENTS
// ======================

// MỞ FORM

btnAdd.addEventListener("click", () => {

    resetForm();

    openModal();
});

// ĐÓNG FORM

btnClose.addEventListener("click", () => {

    closeModal();
});

// SUBMIT FORM

studentForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();

        const isValid = validateForm();

        if(!isValid){

            return;
        }

        const student = {

            id: studentIdInput.value,

            name: fullNameInput.value,

            birth: birthDateInput.value,

            className: classNameInput.value,

            score: averageScoreInput.value,

            email: emailInput.value
        };

        // ADD

        if(editIndex === -1){

            students.push(student);

            showMessage(
                "Thêm sinh viên thành công"
            );
        }
        else{

            // UPDATE

            students[editIndex] = student;

            showMessage(
                "Cập nhật thành công"
            );
        }

        saveStudents();

        renderStudents();

        updateStatistics();

        closeModal();

        resetForm();
    }
);

// ======================
// INIT
// ======================

renderStudents();

updateStatistics();