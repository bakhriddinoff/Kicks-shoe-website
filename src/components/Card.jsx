export default function Card(props) {
    return (
        <li className="card-item">
            <div className="img-wrapper">
                <img src={props.image} alt="trainers" />
                <span className="new">New</span>
            </div>
            <h3 className="card-title">{props.title}</h3>
            <button className="btn">View Product - 
                <span className="price"></span> ${props.price}</button>
        </li>
    )
}