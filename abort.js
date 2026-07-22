const abortController = new AbortController()

// setTimeout((abortController),2000)

async function loadPosts() {
    const postData = await fetch('https://jsonplaceholder.typicode.com/posts',
        
    )
    const Posts = await postData.json()

    console.log(Posts.length)
    
}
loadPosts()