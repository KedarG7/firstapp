


async function ProductUser(){
    const response = await fetch(`https://dummyjson.com/test`)
    console.log(response)
    const data = response.json();
    console.log("userrrrrr",data)
    return data.headers
}


export default async function Product(){

   const user = await  ProductUser()
   console.log(user)


  return (
    <>
    <h1>Hello</h1>
    {/* {user.((elem)=>{
        return(
            <div key={elem.id}>
                <p>{elem.title}</p>
            </div>
        )
    })} */}
    </>
  )
}

