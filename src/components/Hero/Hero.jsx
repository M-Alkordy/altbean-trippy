import styles from './Hero.module.css'

const Hero = ({background , title , subTitle , btn}) => {
  return (
    <div className={styles.hero} style={{ backgroundImage : `url(${background})` }}>
        <h1 className={styles.title}>{title}</h1>
        { subTitle ?
            <p className={styles.subTitle}>{subTitle}</p>
            :
            ""
        }
        {btn ? 
        <button className={styles.btn}>{btn}</button>
        :
        ""
        }
        {/* <button className={styles.btn}>{btn}</button> */}
    </div>
  )
}

export default Hero
