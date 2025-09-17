import React from 'react'
import "./App.css"
import NavBar from './Components/navbar/NavBar'
import Banner from './Components/Banner/Banner'
import RowPost from './Components/RowPost/RowPost'
import {action,adventure,orginals,Animation,Comedy,Crime} from './urls'

const App = () => {
  return (
    <div>
      <NavBar/>
      <Banner/>
      <RowPost title="Netflix Orginals" url={orginals}/>
      <RowPost title="Action" isSmall url={action}/>
      <RowPost title="Adventure" isSmall url={adventure}/>
      <RowPost title="Animation" isSmall url={Animation}/>
      <RowPost title="Comedy" isSmall url={Comedy}/>
      <RowPost title="Crime" isSmall url={Crime}/>

    </div>
  )
}

export default App
