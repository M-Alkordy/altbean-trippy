import './PopularImages.css'
const PopularImages = ({firstImage , secImage}) => {
    return (
        <div className="images">
            <img src={firstImage} alt="" />
            <img src={secImage} alt="" />
        </div>
    )
}

export default PopularImages
