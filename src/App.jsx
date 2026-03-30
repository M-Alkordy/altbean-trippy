import { FaAddressBook, FaHouseUser, FaInfoCircle } from "react-icons/fa"
import Header from "./components/Header/Header"
import Hero from "./components/Hero/Hero"
import NavBar from "./components/NavBar/NavBar"
import Section from "./components/Section/Section"
import SectionTitle from "./components/SectionTitle/SectionTitle"
import { MdHomeRepairService } from "react-icons/md"
import Container from "./components/Container/Container"
import PopularText from "./components/PopularText/PopularText"
import PopularImages from "./components/PopularImages/PopularImages"
import Card from "./components/Card/Card"

function App() {
  const popularContainers = [
    {
      title : "Mt. Daguldul, Batangas",
      description : "One of the most iconic views in luzon, Mt. Taal boosts a Volcano inside a lake inside an island. If you fancy a closer look, the hike up to the crater is a mere 45 minutes, and is easy enough for beginners. Guides will assist you most of the way, and you'll see the peculiar environment found on an active volcano, including volcanic rocks and steam vents. The hike can be dusty and hot, so plan for an early morning trip, and then unwind with some bulalo before heading back home!",
      firstImage : "/assets/img/1.jpg",
      secImage : "/assets/img/2.jpg",
    },
    {
      title : "Taal Volcano, Batangas",
      description : "A nice trek in southern Batangas is the coastal mountain of San Juan, Mt. Daguldul. The name ‘Daguldul’ or ‘Daguldol’ has been used since olden days. It has an onomatopoeic feeling – that of suspense and grandness. Maybe it describes the grandeur of the range and the abrupt rolling of its slopes.Actually a small mountain range, Mt. Daguldul has several ‘gems’ to offer. First, there is the unique seascape that greets the hiker on the intial beach trail. Then, there is trail, moderate in difficulty, passing by woodlands and light forests. In some parts, the greenery is total.",
      firstImage : "/assets/img/3.jpg",
      secImage : "/assets/img/4.jpg",
      reverse : true
    }
  ]
  const recentCards = [
    {
      image : "./assets/img/1.jpg",
      title : "Trip in Indonesia",
      description : "Indonesia, officially the Republic of Indonesia, is a country in Southeast Asia and Oceania between the Indian and Pacific oceans. It consists of over 17,000 islands, including Sumatra, Java, Sulawesi, and parts of Borneo and New Guinea"
    },
    {
      image : "./assets/img/2.jpg",
      title : "Trip in Malaysia",
      description : "Malaysia, is a country in Southeast Asia. The federal constitutional monarchy consists of thirteen states and three federal territories, separated by the South China Sea into two regions, Peninsular Malaysia and Borneo's East Malaysia"
    },
    {
      image : "./assets/img/3.jpg",
      title : "Trip in France",
      description : "France, officially the French Republic is a transcontinental country predominantly located in Western Europe and spanning overseas regions and territories in the Americas and the Atlantic, Pacific and Indian Oceans."
    }
  ]
  
  return (
    <>
      <Header>
        <NavBar
          logo="Trippy"
          items={[
            {
              icon : <FaHouseUser /> ,
              content : "Home"
            },
            {
              icon : <FaInfoCircle />,
              content : "About"
            },
            {
              icon : <MdHomeRepairService /> ,
              content : "Service"
            },
            {
              icon : <FaAddressBook />,
              content : "Contact"
            }
        ]}
        btn="Sign Up"
        />
        <Hero
          background = "/assets/img/heroBg.jpg"
          title="Your Journey Your Story"
          subTitle="Choose Your Favourite Destination."
          btn="Travel Now"
        />
      </Header>
      <Section >
        <SectionTitle title="Popular Destinations" subTitle="Tours dive you the opportunity to see a lot, within a time frame." />
        {popularContainers.map((container , index) => {
          return (
            <Container key={index} reverse={container.reverse}> 
              <PopularText title={container.title} description={container.description} />
              <PopularImages firstImage={container.firstImage} secImage={container.secImage} />
            </Container>
          )
        })}
        
      </Section>
      <Section>
        <SectionTitle title="Recent Trips" subTitle="You can discover unique destination using Google Maps." />
        <Container>
          {recentCards.map((card , index) => {
            return (
              <Card key={index} image={card.image} title={card.title} description={card.description}/>
            )
          })}
        </Container>
      </Section>
    </>
  )
}

export default App
