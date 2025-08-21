import kicks from '../assets/kicks.png'
import footerKicks from '../assets/footerKicks.png'
import tiktok from '../assets/tiktok.png'
import instagram from '../assets/instagram.png'
import facebook from '../assets/facebook.png'
import twitter from '../assets/twitter.png'

const Footer = () => {
    return (
        <footer>
            <div className="top-footer">
                <div className="left-wrapper">
                    <h2 className="heading6">Join our KicksPlus <br /> Club & get 15% off</h2>
                    <p className="footer-text">Sign up for free! Join the community.</p>
                    <form action="#">
                        <input type="email" placeholder='Email address'/>
                        <input type="SUBMIT" className='submit' placeholder='SUBMIT'/>
                    </form>
                </div>
                <div className="right-wrapper">
                    <img src={kicks} alt="" className="kicks" />
                </div>
            </div>

            <div className="bottom-wrapper">
                <div className="link-wrapper">
                    <ul className="footer-ul">
                        <h2 className="about">About us</h2>
                        <p className="footer-link">
                            We are the biggest hyperstore in the universe. <br /> 
                            We got you all cover with our exclusive <br />
                            collections and latest drops.
                        </p>
                    </ul>

                    <ul className="footer-ul">
                        <h2 className="about nd">Categories</h2>
                        <li><a href="#" className="footer-link">Runners</a></li>
                        <li><a href="#" className="footer-link">Sneakers</a></li>
                        <li><a href="#" className="footer-link">Basketball</a></li>
                        <li><a href="#" className="footer-link">Outdoor</a></li>
                        <li><a href="#" className="footer-link">Golf</a></li>
                        <li><a href="#" className="footer-link">Hiking</a></li>
                    </ul>

                    <ul className="footer-ul">
                        <h2 className="about nd">Company</h2>
                        <li><a href="#" className="footer-link">About</a></li>
                        <li><a href="#" className="footer-link">Contact</a></li>
                        <li><a href="#" className="footer-link">Blogs</a></li>
                    </ul>

                    <ul className="footer-ul">
                        <h2 className="about nd">Follow us</h2>
                        <div className="img-wrap">
                            <img className='footer-img' src={facebook} alt="facebook" />
                            <img className='footer-img' src={instagram} alt="instagram" />
                            <img className='footer-img' src={twitter} alt="twitter" />
                            <img className='footer-img' src={tiktok} alt="tiktok" />
                        </div>
                        </ul>

                </div>

                <div className="bottom-img">
                    <img className='big' src={footerKicks} alt="kicks" />
                </div>
            </div>
        </footer>
    )
}

export default Footer;