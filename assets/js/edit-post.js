const params = new URLSearchParams(window.location.search)
const postId = params.get("id") 


const titleInput = document.getElementById("title");
const bodyInput = document.getElementById("body");
const userSelect = document.getElementById("userId");
const option = document.getElementsByTagName("option")

Promise.all([
    fetch("https://dummyjson.com/users?limit=208").then(res => res.json()),
    fetch(`https://dummyjson.com/posts/${postId}`).then(res => res.json())
])
    .then(([usersData, post]) => {

        // تعبئة الحقول
        titleInput.value = post.title;
        bodyInput.value = post.body;

        // تعبئة المستخدمين
        usersData.users.forEach(user => {
            const option = document.createElement("option");
            option.value = user.id;
            option.textContent = user.firstName + " " + user.lastName;
            userSelect.appendChild(option);
        });


        option.value = post.userId

        console.log("POST:", post);
        console.log("SELECT VALUE:", userSelect.value);
    });



