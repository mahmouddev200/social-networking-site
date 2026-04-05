setupUI()
getUser()
getPosts()

function getCurrerntUserId(){
    const urlParams = new URLSearchParams(window.location.search)
    const id = urlParams.get("userid")
    return id
}

function getUser(){

    const id = getCurrerntUserId()
    axios.get(`${baseUrl}/users/${id}`)
    .then(function (response) {
        const user = response.data.data
        document.getElementById("main-info-email").innerHTML = user.email
        document.getElementById("main-info-name").innerHTML = user.name
        document.getElementById("main-info-username").innerHTML = user.username
        document.getElementById("main-info-image").src = user.profile_image
        document.getElementById("name-posts").innerHTML = `${user.username}'s `

        // posts & comments count
        document.getElementById("posts-count").innerHTML = user.posts_count
        document.getElementById("comments-count").innerHTML = user.comments_count

    })
}

function getPosts(){

    // Make a request for a user with a given ID
    const id = getCurrerntUserId()
    axios.get(`${baseUrl}/users/${id}/posts`)
    .then(function (response) {
        let posts = response.data.data
        let bodyContent = ""
        let titleContent = ""
        document.getElementById("user-posts").innerHTML = ""
        for(let post of posts){

            const author = post.author
            // show or hide (edit) button
            let user = getCurrerntUser()
            let isMyPost = user != null && post.author.id == user.id
            let editBtnContent = ``
            if(isMyPost){
                editBtnContent = 
                `
                <button class="btn btn-danger" style="float: right; margin-left: 5px;" onclick="deletePostBtnClicked('${encodeURIComponent(JSON.stringify(post))}')">delete</button>
                <button class="btn btn-secondary" style="float: right;" onclick="editPostBtnClicked('${encodeURIComponent(JSON.stringify(post))}')">edit</button>
                
                `
            }
            if(post.title != null){
                titleContent = post.title
            }
            if(post.body != null){
                bodyContent = post.body
            }
            console.log(post)
            document.getElementById("user-posts").innerHTML += `
                <!-- POST -->
                <div class="card shadow" >
                    <div class="card-header">
                        <img src="${post.author.profile_image}" alt="" class="img-thumbnail rounded-circle border border-2" style="width: 40px;">
                        <b>${post.author.username}</b>

                        ${editBtnContent}
                    </div>
                    <div class="card-body" onclick="postClicked(${post.id})" style="curser: pointer;">
                        <img class="w-100" src="${post.image}" alt="">
                        <h6 class="mt-1" style="color: rgb(199, 198, 198);">${post.created_at}</h6>
                        <h5>${titleContent}</h5>
                        <p>
                            ${bodyContent}
                        </p>
                        <hr>
                        <div>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-pen" viewBox="0 0 16 16">
                                <path d="m13.498.795.149-.149a1.207 1.207 0 1 1 1.707 1.708l-.149.148a1.5 1.5 0 0 1-.059 2.059L4.854 14.854a.5.5 0 0 1-.233.131l-4 1a.5.5 0 0 1-.606-.606l1-4a.5.5 0 0 1 .131-.232l9.642-9.642a.5.5 0 0 0-.642.056L6.854 4.854a.5.5 0 1 1-.708-.708L9.44.854A1.5 1.5 0 0 1 11.5.796a1.5 1.5 0 0 1 1.998-.001m-.644.766a.5.5 0 0 0-.707 0L1.95 11.756l-.764 3.057 3.057-.764L14.44 3.854a.5.5 0 0 0 0-.708z"/>
                            </svg>
                            <span>
                                (${post.comments_count}) comment
                                <span id="post-tag-${post.id}">
                                    
                                </span> 
                            </span>
                        </div>
                    </div>
                </div>
                <!--// POST //-->
                `
            for(tag of post.tags){

                document.getElementById(`post-tag-${post.id}`).innerHTML = `
                    <button class="btn btn-sm rounded-5" style="background-color: gray; color: white">
                        ${tag.name}
                    </button>
                `                        
            }

        }
    })
    .catch(function (error) {
        // handle error
        console.log(error);
    })

}