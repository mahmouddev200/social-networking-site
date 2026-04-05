
let currentPage = 1
let lastPage = 1

// =======INFNITE SCROLL=======

// window.addEventListener("scrollend", function{
//     console.log("hi")
// })

window.addEventListener("scroll", function(){
    const endOfPage = window.innerHeight + window.pageYOffset >= document.body.scrollHeight-50;
    
    
    console.log(window.innerHeight)
    console.log(window.pageYOffset)
    console.log(window.document.body.scrollHeight)

    if(endOfPage && (currentPage < lastPage))
    {
        currentPage = currentPage + 1
        getPosts(false, currentPage)
    }
})
// =======INFNITE SCROLL=======

setupUI()
getPosts()

function userClicked(userId){
    window.location = `profile.html?userid=${userId}`
}

function getPosts(reload = true, page = 1){
    
    // Make a request for a user with a given ID
    toggleLoader(true)
    axios.get(`${baseUrl}/posts?limit=2&page=${page}`)
    .then(function (response) {
        toggleLoader(false)
        let posts = response.data.data
        lastPage = response.data.meta.last_page
        console.log(lastPage)
        let bodyContent = ""
        let titleContent = ""
        if(reload){
            document.getElementById("POSTS").innerHTML ="";

        }
        for(let post of posts){

            // show or hide (edit) button
            let author = post.author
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
            document.getElementById("POSTS").innerHTML += `
                <!-- POST -->
                <div class="card shadow" >
                    <div class="card-header">
                        <span style="cursor: pointer;" onclick="userClicked(${author.id})">
                            <img src="${post.author.profile_image}" alt="" class="img-thumbnail rounded-circle border border-2" style="width: 40px;">
                            <b>${post.author.username}</b>
                        </span>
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
        }).finally(() => {
            toggleLoader(false)
        })

    }

function postClicked(postID){
    window.location = `postdetails.html?postID=${postID}`
}






function addBtnClicked(){

    document.getElementById("post-modal-submit-btn").innerHTML = "Create"
    // document.getElementById("post-id-input").value = post.id
    document.getElementById("RegisterModalLabel1").innerHTML = "Create A New post"
    document.getElementById("post-title-input").value = ""
    document.getElementById("post-body-input").value = ""
    let postModal = new bootstrap.Modal(document.getElementById("create-post-modal"), {})
    postModal.toggle()
}


