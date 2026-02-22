import React from "react";
const Page = ({ params }: { params: { id: string } }) => {
    console.log('params', params);

    const { id } = params;
  // log
    return (
        <h1 className="text-3xl"> user details : {id} </h1>

    )
}

export default Page



