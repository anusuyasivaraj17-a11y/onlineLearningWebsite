

function login() {

    alert("Login Successful!");
    window.location.href = "dashboard.html";

}
function submitQuiz() {
    alert("Congrations! you passed completed the quiz!");
    window.location.href="certificate.html";
}
function searchCourses() {
    let input = document.getElementById("searchBox").value.toLowerCase();
    let courses = document.getElementsByClassName("course");

    for (let i = 0; i < courses.length; i++) {
        let title = courses[i].getElementsByTagName("h3")[0].innerText.toLowerCase();

        if (title.includes(input)) {
            courses[i].style.display = "block";
        } else {
            courses[i].style.display = "none";
        }
    }
}

