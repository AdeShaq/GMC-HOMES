import { useNavigate } from 'react-router-dom'
import CustomBtn from '../../components/CustomBtn'

const HomePage = () => {
  const navigate = useNavigate()

  const handleExplore = () => {
    navigate('/products')
  }
  
  const handleServices = () => {
    navigate('/services')
  }

  return (
    <main className='container mt-5'>
        <h1 className='text-primary m-3'>Welcome to GMC Homes page</h1>

        <p className='text-secondary'>Explore our services, products, and latest blogs to enhance your home experience.</p>
        <p className='text-secondary'>Discover how we can help you create the perfect living</p>

        <div>
          <CustomBtn btnFunc={handleExplore} bgColor='blue'>Explore</CustomBtn>
          <CustomBtn btnFunc={handleServices}>Our Services</CustomBtn>
        </div>
    </main>
  )
}

export default HomePage