import React from 'react'
import { useNavigate } from 'react-router-dom'

function Start() {
    const navigate = useNavigate();
    const onBtnPressed = ()=>{
        navigate('/login')
    }

    return (
        <div>
            Welcome to our Project
            <br />
            <button onClick={onBtnPressed}>Start</button>
        </div>
    )
}

export default Start
