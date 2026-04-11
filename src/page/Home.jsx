import Banner from '../Component/Banner'
import SmartCard from '../Component/SmartCard'
import CategoryBox from '../Component/CategoryBox'
import ProductBox from '../Component/ProductBox'
import HouseholdCleaningEssentials from '../Component/HouseholdCleaningEssentials'

export default function Home() {
  return (
    <div>
      <Banner />
      <SmartCard />
      <CategoryBox />
      <ProductBox />
      <HouseholdCleaningEssentials/>
    </div>
  )
}
