
const postsContainer = document.getElementById("posts");

// جلب المنشورات والمستخدمين معًا
Promise.all([
    fetch("https://dummyjson.com/posts").then(res => res.json()),
    fetch("https://dummyjson.com/users?limit=208").then(res => res.json())
])
    .then(([postsData, usersData]) => {
        const users = usersData.users;

        postsData.posts.forEach(post => {
            
            const user = users.find(u => u.id === post.userId);

            const authorName = user
                ? user.firstName + " " + user.lastName
                : "غير معروف";

            const card = document.createElement("div");
            card.className = "card";

            card.innerHTML += `
    <h3>${post.title}</h3>
    <p>${post.body.substring(0, 100)}...</p>

    <div class="info">
        👍 الإعجابات: ${post.reactions.likes} <br>
            👤 الكاتب: ${authorName}
    </div>

    <button onclick="viewPost(${post.id})">
        عرض التفاصيل
    </button>`


            postsContainer.appendChild(card);
        });
    });

function viewPost(id) {
    window.location.href =`post.html?id=${id}`
}

function goToAddPost() {
    window.location.href = "add-post.html"
}
