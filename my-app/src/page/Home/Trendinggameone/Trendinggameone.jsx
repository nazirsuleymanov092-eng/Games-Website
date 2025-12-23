import React from 'react'
import './Trendinggameone.css'
import trendimage4 from '../../../Image/Rectangle 4.png'

const Trendinggameone = () => {
    return (

        <section>
            <div className="Trendinggame-container-one">

                <div className="Trendheadtext-one">
                    <h1>Lorem Ipsum</h1>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s</p>
                </div>

                <div className="carposter">
                    <div className="poster">
                        <img src={trendimage4} alt="trendimage4" />
                    </div>
                </div>

            </div>
        </section>
    )
}

export default Trendinggameone