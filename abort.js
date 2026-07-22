const Controller = new AbortController()

setTimeout(()=> {
    Controller.abort();
},2000)

async function loadPosts() {

    try{
        const postData = await fetch('https://jsonplaceholder.typicode.com/posts',
        {signal: Controller.signal}
    )
    const Posts = await postData.json()

    console.log(Posts.length)

    }
    catch(error){
        if(error.name === "AbortError"){
            console.log("Request was cancelled")
        }
        else{console.log(error.message)}


    }
    
    
}
loadPosts()