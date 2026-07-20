import React from 'react'
import "./logo.css"
import logoImage from "./cargo logo.webp"

const Logo = () => {
  return (
    <div className="logo-container">
        <div className="glass">
            <img src={logoImage} alt="cargo logo"/>
        </div>       
    </div>
  )
}

export default Logo