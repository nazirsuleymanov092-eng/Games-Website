import React from 'react'
import './Ourprojects.css'

import ourimg from '../../../Image/Rectangle 15.png'
import ourimg1 from '../../../Image/Rectangle 16.png'
import ourimg2 from '../../../Image/Rectangle 17.png'
import ourimg3 from '../../../Image/Rectangle 19.png'
import ourimg4 from '../../../Image/Rectangle 18.png'
import ourimg5 from '../../../Image/Rectangle 20.png'

const Ourprojects = () => {
    return (

        <section>
            <div className="ourProject-container">

                <div className="our-text-content">
                    <h1>Our Recent Projects</h1>
                    <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
                </div>

                <div className="our-cards-content">
                    <div className="cards-component">
                        <div className="one-cards">
                            <img src={ourimg} alt="ourimg" />
                        </div>
                        <div className="one-cards">
                            <img src={ourimg1} alt="ourimg1" />
                        </div>
                        <div className="one-cards">
                            <img src={ourimg2} alt="ourimg2" />
                        </div>
                    </div>

                    <div className="cards-component-one">
                        <div className="two-cards1">
                            <img src={ourimg3} alt="ourimg3" />
                        </div>
                        <div className="two-cards2">
                            <img src={ourimg4} alt="ourimg4" />
                        </div>
                        <div className="two-cards3">
                            <img src={ourimg5} alt="ourimg5" />
                        </div>
                    </div>

                </div>

                <div className="see-all-content">
                    <button>SEE ALL</button>
                </div>
            </div>
        </section>
    )
}

export default Ourprojects