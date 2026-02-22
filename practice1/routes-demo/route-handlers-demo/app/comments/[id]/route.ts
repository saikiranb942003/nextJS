import { parse } from "path";
import { comments } from "../data";

export async function GET(_request:Request,
    {params} : {params: Promise< {id: string}> }
) {
    const {id} = await params;
    const newComment = comments.find( (comment) => {
        return comment.id === parseInt(id) ;
    } )
    return Response.json(newComment);
}

export async function PATCH(request:Request,
    {params} : {params: Promise< {id: string}> }
) { 
    const {id} = await params; 
    const body = await request.json(); 

    const index = comments.findIndex((comment) => (comment.id) === parseInt(id));
   
    comments[index].text = body; 

    return Response.json(comments[index]);

}