
const userSelect = document.getElementById("userId");
const form = document.getElementById("addPostForm");

// جلب المستخدمين لاختيار userId
fetch("https://dummyjson.com/users?limit=208")
    .then(res => res.json())
    .then(data => {
        data.users.forEach(user => {
            const option = document.createElement("option");
            option.value = user.id;
            option.innerText = user.firstName + " " + user.lastName;
            userSelect.appendChild(option);
        });
    });

// عند إرسال الفورم
form.addEventListener("submit", function (e) {
    e.preventDefault();

    const newPost = {
        title: document.getElementById("title").value,
        body: document.getElementById("body").value,
        userId: Number(document.getElementById("userId").value)
    };

    fetch("https://dummyjson.com/posts/add", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newPost)
    })
        .then(res => res.json())
        .then(data => {
            console.log("ADD POST RESPONSE:", data);



            window.location.href = "posts.html";
        });
});
