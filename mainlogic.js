
const baseUrl = "https://tarmeezacademy.com/api/v1"


// function setupUI() {
//   const token = localStorage.getItem("token");
//   const loginDiv = document.getElementById("login-div");
//   const logoutDiv = document.getElementById("logout-div");
//   const addPostDiv = document.getElementById("add-post");
//   const commentDiv = document.getElementById("comment-input");

//   if (token == null) {
//     if (addPostDiv) addPostDiv.style.setProperty("display", "none", "important");
//     if (commentDiv) commentDiv.style.setProperty("display", "none", "important");
//     if (loginDiv) loginDiv.style.setProperty("display", "flex", "important");
//     if (logoutDiv) logoutDiv.style.setProperty("display", "none", "important");
//   } else {
//     if (addPostDiv) addPostDiv.style.setProperty("display", "flex", "important");
//     if (loginDiv) loginDiv.style.setProperty("display", "none", "important");
//     if (logoutDiv) logoutDiv.style.setProperty("display", "flex", "important");
//     const user = getCurrerntUser();
//     if (user) {
//       const nameEl = document.getElementById("showName");
//       const imgEl = document.getElementById("nav-user-image");
//       if (nameEl) nameEl.innerHTML = user.username;
//       if (imgEl) imgEl.src = user.profile_image;
//     }
//   }
// }


// ========= POST REQUESTS =========

function createNewPostClicked(){
    let postId = document.getElementById("post-id-input").value
    let isCreat = postId == null || postId == ""


    const title = document.getElementById("post-title-input").value
    const body = document.getElementById("post-body-input").value
    const image = document.getElementById("post-image-input").files[0]
    let formData = new FormData()
    formData.append("body", body)
    formData.append("title", title)
    formData.append("image", image)

    let url = ``
    const token = localStorage.getItem("token")
    const headers = {
        "Content-Type": "multipart/form-data",
        "authorization": `Bearer ${token}`
    }

    if(isCreat){
        url = `${baseUrl}/posts`

    }else{

        formData.append("_method", "put")
        url = `${baseUrl}/posts/${postId}`           
    }

    toggleLoader(true)
    axios.post(url, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
            "authorization": `Bearer ${token}`
        }
    })
    .then((response) => {
        const modal = document.getElementById("create-post-modal")
        const modalInstance = bootstrap.Modal.getOrCreateInstance(modal)
        modalInstance.hide()
        showAlert("New Post Has Been Created", "success")
        getPosts()
    })
    .catch((error) =>{
        const message = error.response.data.message
        showAlert(message, "danger")        
    }).finally(() => {
        toggleLoader(false)
    })
    
}

function editPostBtnClicked(postObject){
    let post = JSON.parse(decodeURIComponent(postObject))

    document.getElementById("post-modal-submit-btn").innerHTML = "Update"
    document.getElementById("post-id-input").value = post.id
    document.getElementById("RegisterModalLabel1").innerHTML = "Edit post"
    document.getElementById("post-title-input").value = post.title
    document.getElementById("post-body-input").value = post.body
    let postModal = new bootstrap.Modal(document.getElementById("create-post-modal"), {})
    postModal.toggle()
}

function deletePostBtnClicked(postObject){
    let post = JSON.parse(decodeURIComponent(postObject))
   
    document.getElementById("delete-post-id-input").value = post.id
    let postModal = new bootstrap.Modal(document.getElementById("delete-post-modal"), {})
    postModal.toggle()
}

function confirmPostDelete(){
    const token = localStorage.getItem("token")
    const postId = document.getElementById("delete-post-id-input").value
    const url = `${baseUrl}/posts/${postId}`
    const headers = {
        "Content-Type": "multipart/form-data",
        "authorization": `Bearer ${token}`
    }

    axios.delete(url,  {
        headers: headers
    })
    .then((response) => {
        console.log(response)

        
        const modal = document.getElementById("delete-post-modal")
        const modalInstance = bootstrap.Modal.getInstance(modal)
        modalInstance.hide()
        showAlert("The Post Has Been Deleted successfuly", "success")
        getPosts()
    })
    .catch((error) =>{
        console.log(error)
        const message = error.response?.data?.message
        showAlert(message, "danger")
    })
}

function profileClicked(){
    const user = getCurrerntUser()
    const userId = user.id
    window.location = `profile.html?userid=${userId}`
}

function setupUI(){
    const token = localStorage.getItem("token")
    const loginDiv = document.getElementById("login-div")
    const logoutDiv = document.getElementById("logout-div")
    const addPostDiv = document.getElementById("add-post")
    // const commentDiv = document.getElementById("comment-input")
    


    if(token == null){
        if(addPostDiv != null)
        {
            addPostDiv.style.setProperty("display", "none", "important")
        }
        // if(commentDiv == null){
        //     commentDiv.style.setProperty("display", "none", "important")
        // }
        if(loginDiv)loginDiv.style.setProperty("display", "flex", "important") 
        if(logoutDiv)logoutDiv.style.setProperty("display", "none", "important")
    }else{ // for logged in user

        if(addPostDiv != null)
        {
            addPostDiv.style.setProperty("display", "flex", "important")
        }
        loginDiv.style.setProperty("display", "none", "important") 
        logoutDiv.style.setProperty("display", "flex", "important")
        
        const user = getCurrerntUser()
        document.getElementById("showName").innerHTML = user.username
        document.getElementById("nav-user-image").src = user.profile_image
        // if(commentDiv != null){
        //     commentDiv.style.setProperty("display", "inline", "important")
        // }


    }
}

function loginButtonClicked(){
    const username = document.getElementById("username-input").value
    const password = document.getElementById("password-input").value
    const params = {
        "username": username,
        "password": password
    }

    const url = `${baseUrl}/login`
    toggleLoader(true)
    axios.post(url, params)
    .then((response) => {
        toggleLoader(false)
        localStorage.setItem("token", response.data.token)
        localStorage.setItem("user", JSON.stringify(response.data.user))
        const modal = document.getElementById("exampleModal")
        const modalInstance = bootstrap.Modal.getInstance(modal)
        modalInstance.hide()
        showAlert("login successfuly", "success")
        setupUI()
    }) 
    .catch((error) =>{
        console.log(error)
        const message = error.response?.data?.message || "Login failed"
        showAlert(message, "danger")
    }).finally(() => {
        toggleLoader(false)
    })
}


function toggleLoader(show = true){
    if(show){
        document.getElementById("loader").style.visibility = 'visible'
    }else{
        document.getElementById("loader").style.visibility = 'hidden'

    }
}

function registerBtnClicked(){
    const name = document.getElementById("Register-name-input").value
    const username = document.getElementById("Register-username-input").value
    const password = document.getElementById("Register-password-input").value
    const profileImage = document.getElementById("Register-image-input").files[0]

    let formData = new FormData()
    formData.append("name", name)
    formData.append("username", username)
    formData.append("password", password)
    formData.append("image", profileImage)

    const headers = {
        "Content-Type": "multipart/from-data"
    }

    const url = `${baseUrl}/register`
    toggleLoader(true)
    axios.post(url, formData, {
        headers: headers
    })
    .then((response) => {
        localStorage.setItem("token", response.data.token)
        localStorage.setItem("user", JSON.stringify(response.data.user))
        const modal = document.getElementById("register-modal")
        const modalInstance = bootstrap.Modal.getInstance(modal)
        modalInstance.hide()
        showAlert("New User Registered successfuly" , "success")
        setupUI()
    }).catch((error) =>{
        
        const message = error.response.data.message
        showAlert(message, "danger")
    }).finally(() => {
        toggleLoader(false)
    })
}

function logout(){
    localStorage.removeItem("token")
    localStorage.removeItem("user")
    showAlert("logout successfuly","success")
    setupUI()
}


function showAlert(contentMessage, type){
    const alertPlaceholder = document.getElementById('liveAlertPlaceholderr')
    const appendAlert = (message, type) => {
    const wrapper = document.createElement('div')
    wrapper.innerHTML = [
        `<div class="alert alert-${type} alert-dismissible" role="alert">`,
        `   <div>${message}</div>`,
        '   <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>',
        '</div>'
    ].join('')
        
    alertPlaceholder.append(wrapper)
    }
    appendAlert(contentMessage, type)
    // todo: hide alert
    setTimeout(() => {
        const alert = bootstrap.Alert.getOrCreateInstance('#liveAlertPlaceholderr')
        alert.hide()
    }, 2000);
}


function getCurrerntUser(){
    let user = null
    const storageUser = localStorage.getItem("user")
    if(storageUser != null){
        user = JSON.parse(storageUser)
    }
    return user
}