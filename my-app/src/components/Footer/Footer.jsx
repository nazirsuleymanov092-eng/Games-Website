import React from 'react'
import './Footer.css'
import images from '../../Image/5466967.jpg'
import { Link } from 'react-router-dom'
const Footer = () => {
    return (

        <div className='footer'>
            <div className="footer-head">
                <div className="search-input-container">

                    <div className="search-text-content">
                        <h1>Lorem Ipsum</h1>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
                    </div>

                    <div className="search-content">

                        <div className="right-content">
                            <h1>Stay in the loop</h1>
                            <p>Subscribe to receive the latest news and updates about TDA.
                                We promise not to spam you! </p>
                        </div>

                        <div className="left-content">
                            <input type="text" placeholder='Enter email address' /><button>Continue</button>
                        </div>

                    </div>
                    
                </div>
            </div>

            <div className="footer-container">

                <div className="footer-main">

                    <div className="logos">

                        <div className="imm">
                            <img src={images} alt="images" />
                        </div>

                        <div className="ppp">
                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. </p>
                        </div>

                        <div className="hhh">
                            <h2>@Lorem</h2>
                        </div>

                    </div>
                </div>

                <div className="footer-main1">
                    <div className="main1-content">
                        <li id='a-links'><Link to={"/about"}>About us</Link></li>

                        <li id='a-link'>
                            <a href='#'>Zeux</a>
                            <a href='#'>Portfolio</a>
                            <a href='#'>Careers</a>
                            <a href='#'>Contact us</a>
                        </li>

                    </div>

                </div>


                <div className="footer-main2">
                    <div className="footer-mm">

                        <div className="cont">
                            <li><Link to={"/contact"}>Contact us</Link></li>
                        </div>

                        <div className="p-lorem2">
                            <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                        </div>

                        <div className="numbers">
                            <h3>+908 89097 890</h3>
                        </div>


                    </div>



                </div>


                <div className="footer-main3">
                    <a href='#'><i class="fa-brands fa-facebook"></i></a>
                    <a href='#'><i class="fa-brands fa-instagram"></i></a>
                    <a href='#'><i class="fa-brands fa-twitter"></i></a>
                    <a href='#'><i class="fa-brands fa-linkedin-in"></i></a>
                </div>
            </div>

            <div className="footer-line">
                <div className="line"></div>

                <h3>Copyright ® 2022 prodesigner All rights Rcerved</h3>
            </div>
        </div>
    )
}

export default Footer