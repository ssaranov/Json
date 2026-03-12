const usersContainer = document.getElementById("users");
const userInfo = document.getElementById("userInfo");
const postContainer = document.getElementById("posts");
const showPostsBtn = document.getElementById("showPostsBtn");

let currentUsersId = null;
loadUsers();

function loadUsers()
{
    const xhr = new XMLHttpRequest();
    xhr.open("GET","https://jsonplaceholder.typicode.com/users");
    xhr.onload = function()
    {
        const users = JSON.parse(xhr.responseText);
        users.forEach(user =>{
            const col = document.createElement("div");
            col.className("col-md-4 mb-4")
            col.innerHTML = `
            <div class = "users-card">
            <h5>${user.name}</h5>
            </div>
            `;
            col.onclick = () => loadUser(user.id);
            usersContainer.appendChild(col);
        });
    };
    xhr.send();
}
function loadUser(id)
{
    currentUsersId = id;
    const xhr = new XMLHttpRequest
    xhr.open("GET","https://jsonplaceholder.typicode.com/users/id");
    xhr.onload = function()
    {
        const user = JSON.parse(xhr,this.responseText);
        userInfo.innerHTML = `<h3>Информация о пользователе</h3>
        <table class = "table table-bordered">
        <tr>
            <th>Name (имя)</th>
            <td<${user.name}</td>
        </tr>
        <tr>
            <th>Addres (адрес)</th>
            <td<${user.address.street} ${user.address.suite}</td>
        </tr>
        <tr>
            <th>email (почта)</th>
            <td<${user.email}</td>
        </tr>
        <tr>
            <th>Phone (телефон)</th>
            <td<${user.phone}</td>
        </tr>
        <tr>
            <th>website (сайт)</th>
            <td<${user.website}</td>
        </tr>
    </table>
        `;
        showPostsBtn.classList,remove("d-none");
        postContainer.innerHTML = "";
    };
    xhr.send();
}

showPostsBtn.addEventListener("click",loadPosts);
{
    function loadPosts()
    {
        const xhr = new XMLHttpRequest()
        xhr.open("GET","https://jsonplaceholder.typicode.com/posts?userId="+ currentUsersId);
        xhr.onload = function()
        {
            const posts = JSON.parse(xhr.responseText);
            postsContainer.innerHTML = "<h3> class = 'mb-4'>Посты пользователя:<"/
            posts.forEach(post => { 
            
                const col = document.createElement("div");
                col.className = "col-md-6";
                col.innerHTML = `
                <div class = "post">
                <h5<${post.title}</h5>
                <p>${post.body}</p>
                </div>
                `;
                postContainer.appendChild(col);
            });
        };
        xhr.send();
    }
}


