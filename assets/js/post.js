const params = new URLSearchParams(window.location.search);
const postId = params.get("id");


if (!postId) {
    document.body.innerHTML = "لا يوجد منشور";
}

// جلب تفاصيل المنشور
fetch(`https://dummyjson.com/posts/${postId}`)
    .then(res => res.json())
    .then(post => {
        document.getElementById("title").innerText = post.title;
        document.getElementById("body").innerText = post.body;

        document.querySelector("#likes").innerText = post.reactions.likes

        // الوسوم
        const tagsDiv = document.getElementById("tags");
        post.tags.forEach(tag => {
            const span = document.createElement("span");
            span.innerText = tag;
            tagsDiv.appendChild(span);
        });

        // جلب اسم الكاتب

        fetch(`https://dummyjson.com/users/${post.userId}`)
            .then(res => res.json())
            .then(user => {
                document.getElementById("author").innerText =
                    user.firstName + " " + user.lastName;
            })
            .catch(() => {
                document.getElementById("author").innerText = "غير معروف";
            });
    });

// جلب التعليقات
fetch(`https://dummyjson.com/posts/${postId}/comments`)
    .then(res => res.json())
    .then(data => {
        const commentsDiv = document.getElementById("comments");

        data.comments.forEach(c => {
            const div = document.createElement("div");
            div.className = "comment";
            div.innerText = c.body;
            commentsDiv.appendChild(div);
        });
    });
function editPost() {
    window.location.href = `edit-post.html?id = ${postId}`
}



function deletePost() {
    fetch(`https://dummyjson.com/posts/${postId}`, {
        method: "DELETE"
    })
        .then(res => res.json())
        .then(data => {
            console.log("DELETE RESPONSE:", data);
            window.location.href = "posts.html"
        });
}

