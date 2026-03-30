import './Card.css'
const Card = ({image , title , description}) => {
    return (
        <div className="card">
            <div className="image">
                <img src={image} alt="" />
            </div>
            <h2>{title}</h2>
            <p>{description}</p>
        </div>
    )
}

export default Card
