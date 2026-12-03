import Hero from "../components/Common/Hero"
import Navbar from "../components/Common/Navbar"
import Menu from "../components/Common/Menu"
import PromoSection from "../components/Common/PromoSection"
import Footer from "../components/Common/Footer"

const HomePage = () => {
  return (
    <div>
        <Navbar />
        <Hero />
        <Menu />
        <PromoSection />
        <Footer />
      
    </div>
  )
}

export default HomePage
