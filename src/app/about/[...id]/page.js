import React from 'react'

const productDetail = async({params}) => {
 
  let data=await params;

  console.log(data);
  
  
  return (
    <div>
      <h1>This is product  page</h1>
    </div>
  )
}

export default productDetail
