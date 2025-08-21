import fiveStar from '../assets/5stars.png'
import trainer1 from '../assets/trainer-red.png'
import trainer2 from '../assets/trainer-pink.png'
import trainer3 from '../assets/trainer-black.png'
import person1 from '../assets/roundImg3.png'
import person2 from '../assets/roundImg2.png'
import person3 from '../assets/roundImg1.png'
const Reviews = () => {
    return (
        <section className="review">
            <div className="drops-top">
                <h2 className='heading2'>
                    Reviews
                </h2>
                {/* Component bo'lishi kerak */}
                <button className='shop shop2 shop3'>SEE ALL</button>
            </div>

        <div className="karta-wrapper">
            <div className="karta">
                <div className="contenter">
                    <div className="text-side">
                        <h4 className="reviews-heading">Good Quality</h4>
                        <p className="reviews-text">I highly recommend shopping from <br /> kicks</p>
                        <div className="wrapping">
                            <img src={fiveStar} alt="fiveStar" className="stars" /> 
                            <span className="rate">5.0</span>
                        </div>
                    </div>
                        <img className='roundImgs' src={person1} alt="person" />
                    </div>

                    <div className="photo-side">
                        <img className='imgg' src={trainer1} alt="Trainers" />
                    </div>
            </div>

            <div className="karta">
                <div className="contenter">
                    <div className="text-side">
                        <h4 className="reviews-heading">Good Quality</h4>
                        <p className="reviews-text">I highly recommend shopping from <br /> kicks</p>
                        <div className="wrapping">
                            <img src={fiveStar} alt="fiveStar" className="stars" /> 
                            <span className="rate">5.0</span>
                        </div>
                    </div>
                        <img className='roundImgs' src={person2} alt="person" />
                    </div>

                    <div className="photo-side">
                        <img className='imgg' src={trainer2} alt="Trainers" />
                    </div>
            </div>

            <div className="karta">
                <div className="contenter">
                    <div className="text-side">
                        <h4 className="reviews-heading">Good Quality</h4>
                        <p className="reviews-text">I highly recommend shopping from <br /> kicks</p>
                        <div className="wrapping">
                            <img src={fiveStar} alt="fiveStar" className="stars" /> 
                            <span className="rate">5.0</span>
                        </div>
                    </div>
                        <img className='roundImgs' src={person3} alt="person" />
                    </div>

                    <div className="photo-side">
                        <img className='imgg' src={trainer3} alt="Trainers" />
                    </div>
            </div>

        </div>


        </section>
    )
}

export default Reviews;