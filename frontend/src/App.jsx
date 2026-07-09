import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import VideoJS from './VideoJS'
import { useRef } from 'react'

function App() {
  const playerRef=useRef(null)
    const videoLink="http:localhost:4000/uploads/cources/16f530b8-9753-496d-98fb-17c235abdcfe/index.m3u8"

    const videoOptions={

      controls:true,
      responsive:true,
      fluid:true,
      source:[
        {
          src:videoLink,
          type:"application/x-mpegURL"
        }
      ]
    }

  return (
    <>
    <div>
      <h1>
        <videojs
        options={videoOptions}
        onReady={handleReady}
        />
      </h1>
    </div>
    
    </>
  )
}

export default App
