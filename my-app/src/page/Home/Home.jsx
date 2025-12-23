import React from 'react'
import './Home.css'

import image from '../../Image/cry 1.png'
import image1 from '../../Image/unreal 1.png'
import Trendinggame from './Trendinggame/Trendinggame'
import Trendinggameone from './Trendinggameone/Trendinggameone'
import Bigposter from './Bigposter/Bigposter'
import Ourprojects from './Ourprojects/Ourprojects'


const Home = () => {
    return (
        <>
            <section>
                <div className="container-home">

                    <div className="main-content">

                        <div className="background-text">
                            <div className="text">
                                <h4>Proved By prodesigner</h4>
                            </div>
                            <div className="text1">
                                <h2>Work that we produce for our clients</h2>
                            </div>
                            <div className="text2">
                                <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard.</p>
                            </div>
                            <div className="btn">
                                <button>Get more details</button>
                            </div>
                        </div>
                        <div className="background-image"></div>

                        <div className="logo-page">
                            <img src={image} alt="image" />
                            <img src={image1} alt="image1" />
                        </div>
                    </div>
                </div>
            </section>
            <Trendinggame />
            <Trendinggameone />
            <Bigposter />
            <Ourprojects />
        </>

    )
}

export default Home