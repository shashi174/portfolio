import React from 'react'

function Home() {
    return (
        <div style={{ backgroundColor: 'rgba(184, 190, 187, 1)', width: '100%', height: "100%", padding: '2rem', flexDirection: 'row', display: 'flex', justifyContent: 'center', alignItems: 'center', boxSizing: 'border-box' }}>

            <div style={{ flex: '1', border: '2px solid red', padding: '1rem', boxShadow: '15px 15px 15px rgba(175, 85, 43, 0.3)', backgroundColor: 'white', height: '100%' }}>
                <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Welcome to My Portfolio</h1>
                <p style={{ fontSize: '1.5rem' }}>Explore my projects and skills.</p>
            </div>
            <div style={{flex: '1' ,backgroundColor: 'white', backgroundColor: 'white', height: '100%', border: '2px solid red',}}>
                <button style={{ padding: '1rem 2rem', fontSize: '1rem',  cursor: 'pointer' }}>Get Started</button>
            </div>
        </div>
    )
}

export default Home