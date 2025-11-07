const loginContainer = document.querySelector('.login-container');
const signupContainer = document.querySelector('.signup-container');

function openPage(page) {
    if (page === 'login') {
        loginContainer.style.display = 'grid';
        signupContainer.style.display = 'none';
    } else if (page === 'signup') {
        signupContainer.style.display = 'grid';
        loginContainer.style.display = 'none';
    }
}

// ------------------ Signup ------------------
async function signupUser() {
    const name = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    try {
        const res = await axios.post('http://localhost:5000/api/auth/signup', {
            name, email, password
        });

        alert(res.data.message);
        openPage('login'); 
    } catch (err) {
        alert(err.response?.data?.message || 'Something went wrong');
    }
}

// ------------------ Login ------------------
async function loginUser() {
    const email = document.getElementById('username-login').value;
    const password = document.getElementById('password-login').value;

    try {
        const res = await axios.post('http://localhost:5000/api/auth/login', {
            email, password
        });

        
        localStorage.setItem('token', res.data.token);
        alert('Login Successful');
        window.location.href = 'dashboard.html';
    } catch (err) {
        alert(err.response?.data?.message || 'Login failed');
    }
}

// ------------------ Add Blog ------------------
async function addPost() {
    const title = document.getElementById('post-title').value;
    const content = document.getElementById('post-content').value;
    const token = localStorage.getItem('token'); 

    if (!token) {
        alert("Please login first");
        window.location.href = "index.html";
        return;
    }

    try {
        const res = await axios.post(
            'http://localhost:5000/api/blogs/create',
            { title, content },
            {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        );

        alert(res.data.message);
        getAllBlogs(); 
    } catch (err) {
        alert(err.response?.data?.message || "Something went wrong while posting");
    }
}


// ------------------ Get All Blogs ------------------
async function getAllBlogs() {
    try {
        const res = await axios.get('http://localhost:5000/api/blogs');
        displayBlogs(res.data);
    } catch (err) {
        console.log(err.response?.data?.message || 'Error fetching blogs');
    }
}

function displayBlogs(blogs) {
    const blogsList = document.getElementById('posts-container');
    blogsList.innerHTML = '';

    blogs.forEach(blog => {
        const div = document.createElement('div');
        div.classList.add('blog-card');
        div.innerHTML = `
            <h3>${blog.title}</h3>
            <p>${blog.content}</p>
            <small>By: ${blog.author?.name || 'Anonymous'}</small>
        `;
        blogsList.appendChild(div);
    });
}

// ------------------ Dashboard Controls ------------------
function openDashboard() {
    document.getElementById('dashboard-container').style.display = 'block';
    document.getElementById('overlay').style.display = 'block';
}

function closeDashboard() {
    document.getElementById('dashboard-container').style.display = 'none';
    document.getElementById('overlay').style.display = 'none';
}

// ------------------ Logout ------------------
function logout() {
    localStorage.removeItem('token');
    window.location.href = 'index.html';
}

async function loadPublicBlogs() {
  try {
    const res = await axios.get('http://localhost:5000/api/blogs');
    const blogsList = document.getElementById('public-blogs-list');
    blogsList.innerHTML = '';

    res.data.forEach(blog => {
      const div = document.createElement('div');
      div.classList.add('blog-card');
      div.innerHTML = `
        <h3>${blog.title}</h3>
        <p>${blog.content.substring(0, 100)}...</p>
        <p><strong>By:</strong> ${blog.author?.name || "Anonymous"}</p>
      `;
      blogsList.appendChild(div);
    });
  } catch (err) {
    console.log("Error loading blogs:", err.message);
  }
}


if (window.location.pathname.includes("index.html")) {
  loadPublicBlogs();
}


