import bigImg from '../assets/heroimg.jpg'
import secImg from '../assets/heroimg1.png'
import rdImg from '../assets/heroimg2.png'


const Hero = () => {
    return (
        <section className="section1">
            <h1>DO IT <span className='spn1'>RIGHT</span></h1>
            <div className="wrappers">
                <img className='img1' src={bigImg} alt="Main img of trainers"/>
                <div className="imgs-wrappers">
                    <img className='img3' src={rdImg} alt="img of trainers"/>
                    <img className='img2' src={secImg} alt="img of trainers"/>
                </div>
                <div className="text-wrappers">
                    <h2 className="heading">NIKE AIR MAX</h2>
                    <p className="text1">Nike introducing the new air max for <br /> everyone's comfort</p>
                    <button className='shop'>SHOP NOW</button>
                </div>
                <div className="adver">Nike product of the year </div>
            </div>
        </section>
    )
}

export default Hero;