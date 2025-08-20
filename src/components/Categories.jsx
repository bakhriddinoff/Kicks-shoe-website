import trainers1 from '../assets/trainers1.png'
import trainers2 from '../assets/trainers2.png'
import arrow from '../assets/arrow.png'

const Categories = () => {
    return (
        <section className="categories">
            <div className="top-wrapper">
                <h2 className="heading3">Categories</h2>
                <div className="changer-wrapper">
                    <button className="changer previous"></button>
                    <button className="changer next"></button>
                </div>
            </div>
            <div className="type">
                <div className="left-shoe">
                    <img className="img-type1 img-type2" src={trainers1} alt="trainers"/>
                    <div className="wrapper2">
                        <h3 className='heading4'>Lifestyle <br/>Shoes</h3>
                        <button className="btn3">
                            <img src={arrow} alt="arrow" />
                        </button>
                    </div>
                </div>
                <div className="right-shoe">
                    <img className="img-type1" src={trainers2} alt="trainers" />
                        <div className="wrapper2">
                        <h3 className='heading4'>Lifestyle <br/>Shoes</h3>
                        <button className="btn3">
                            <img src={arrow} alt="arrow" />
                        </button>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Categories;