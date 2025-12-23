import React from 'react'
import './Bigposter.css'

import groupimage from '../../../Image/Group 48.png'
import groupimage1 from '../../../Image/Group 49.png'
import groupimage2 from '../../../Image/Group 50.png'
import groupimage3 from '../../../Image/Group 51.png'
import groupimage4 from '../../../Image/Group 52.png'
import groupimage5 from '../../../Image/Group 54.png'


const Bigposter = () => {
    return (
        <section>
            <div className="bigPoster">

                <div className="bigposter-textContent">
                    <div className="bigcontent">
                        <h1>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s,</p>
                    </div>

                    <div className="logoimagecontent">

                        <div className="logoimagecards">

                            <div className="logoimagecardstwo">

                                <div className="logoimagecard">
                                    <img src={groupimage} alt="groupimage" />
                                    <h5>Mobile Game Development</h5>
                                    <button><i class="fa-solid fa-arrow-right-long"></i></button>

                                </div>

                                <div className="logoimagecard">
                                    <img src={groupimage1} alt="groupimage1" />
                                    <h5>PC Game Development</h5>
                                    <button> <i class="fa-solid fa-arrow-right-long"></i></button>

                                </div>

                                <div className="logoimagecard">
                                    <img src={groupimage2} alt="groupimage2" />
                                    <h5>PS4 Game Development</h5>
                                    <button> <i class="fa-solid fa-arrow-right-long"></i></button>

                                </div>

                            </div>

                            <div className="logoimagecardsone">

                                <div className="logoimagecard">
                                    <img src={groupimage3} alt="groupimage3" />
                                    <h5>AR/VR Solutions</h5>
                                    <button> <i class="fa-solid fa-arrow-right-long"></i></button>

                                </div>

                                <div className="logoimagecard">
                                    <img src={groupimage4} alt="groupimage4" />
                                    <h5>AR/ VR design</h5>
                                    <button> <i class="fa-solid fa-arrow-right-long"></i></button>

                                </div>

                                <div className="logoimagecard">
                                    <img src={groupimage5} alt="groupimage5" />
                                    <h5>3D Modelings</h5>
                                    <button><i class="fa-solid fa-arrow-right-long"></i></button>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                <div className="bigPostermain">
                </div>
            </div>
        </section>
    )
}

export default Bigposter