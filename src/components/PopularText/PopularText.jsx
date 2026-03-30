import './PopularText.css'
const PopularText = ({title , description}) => {
    return (
        <div className="text">
            <h1>{title}</h1>
            <p>{description}</p>
        </div>
    )
}

export default PopularText
