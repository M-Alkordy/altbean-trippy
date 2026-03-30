import { FaAddressBook, FaHouseUser, FaInfoCircle } from 'react-icons/fa'
import NavBar from '../components/NavBar/NavBar'
import { MdHomeRepairService } from 'react-icons/md'
import { Outlet } from 'react-router-dom'

const Root = () => {
  return (
    <>
      <NavBar
        logo='Trippy'
        items={[
          {
            icon: <FaHouseUser />,
            content: 'Home',
            url : "/"
          },
          {
            icon: <FaInfoCircle />,
            content: 'About',
            url : "/about"
          },
          {
            icon: <MdHomeRepairService />,
            content: 'Service',
            url : "/service"
          },
          {
            icon: <FaAddressBook />,
            content: 'Contact',
            url : "/contact"
          }
        ]}
        btn='Sign Up'
      />
      <Outlet />
    </>
  )
}

export default Root
