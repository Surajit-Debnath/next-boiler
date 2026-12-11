import axios from 'axios';
async function getPosts(){
    const responce=await axios.get("https://jsonplaceholder.typicode.com/posts");
    return responce.data;
}

export default async function Posts(){
    const posts=await getPosts();
    return <div>
        {posts.map((post:postInterface)=><Post key={post.id} id={post.id} title={post.title} body={post.body}/>)}
    </div>
}
interface postInterface{
    id:number
    title:string,
    body:string
}
function Post({id,title,body}:postInterface){
    return( 
    <div>
        <div className='text-amber-800'>
           {id} {title}
        </div>
        <div>
            {body}
        </div>
    </div>
    )
}