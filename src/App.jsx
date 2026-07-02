// import React, { useEffect, useState } from 'react'
import useFetch from './custom hooks/useFetch'

const App = () => {

  const data = useFetch("https://jsonplaceholder.typicode.com/users")

  return (
    <div>


      {data.map((item) => (
        <div key={item.id}>
          <p>{item.name}</p>
          <p>{item.email}</p>
          <hr />
        </div>
      ))}

    </div>
  )
}

export default App
