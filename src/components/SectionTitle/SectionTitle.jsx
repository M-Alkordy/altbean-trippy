import './SectionTitle.css'

const SectionTitle = ({title , subTitle}) => {
    return (
        <>
            <h1 className='title'>{title}</h1>
            <p className='subTitle'>{subTitle}</p>
        </>
    )
}

export default SectionTitle
