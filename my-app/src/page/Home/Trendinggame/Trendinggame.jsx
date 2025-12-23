import React from 'react'
import './Trendinggame.css'
import trendimage from '../../../Image/Rectangle 23.png'
import trendimage1 from '../../../Image/Rectangle 24.png'
import trendimage2 from '../../../Image/Rectangle 25.png'
import trendimage3 from '../../../Image/Rectangle 26.png'
const Trendinggame = () => {

    return (
        <section>
            <div className="Trendinggame-container">
                <div className="Trendheadtext">
                    <h1>Currently Trending Games</h1>
                    <button>SEE ALL</button>
                </div>

                <div className="cardcontainer">

                    <div className="cards">
                        <img src={trendimage} alt="trendimage" />
                        <div className="cards-text">
                            <i class="fa-solid fa-fire"></i>
                            <h2>40 Followers</h2>
                        </div>
                    </div>

                    <div className="cards">
                        <img src={trendimage1} alt="trendimage1" />
                        <div className="cards-text">
                            <i class="fa-solid fa-fire"></i>
                            <h2>40 Followers</h2>
                        </div>

                    </div>
                    <div className="cards">
                        <img src={trendimage2} alt="trendimage2" />
                        <div className="cards-text">
                            <i class="fa-solid fa-fire"></i>
                            <h2>40 Followers</h2>
                        </div>

                    </div>
                    <div className="cards">
                        <img src={trendimage3} alt="trendimage3" />
                        <div className="cards-text">
                            <i class="fa-solid fa-fire"></i>
                            <h2>40 Followers</h2>
                        </div>

                    </div>
                </div>

                <div className="textlorem">
                    <h1>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</h1>
                </div>

            </div>
        </section>
    )
}

export default Trendinggame