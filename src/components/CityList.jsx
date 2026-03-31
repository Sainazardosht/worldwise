import CityItem from './CityItem.jsx'
import Message from './Message.jsx'
import styles from './CityList.module.css'
import Spinner from './Spinner.jsx'
import { useCities } from '../contexts/CitiesContext.jsx'
function CityList() {
    const {cities,isLoading} = useCities()
    if (isLoading) return <Spinner />
    if (!cities.length) return <Message message="Add your first city by clicking on the city of the map" />
    console.log("City IDs:", cities.map((c) => c.id));

    return (
        <ul className={styles.cityList}>
            {cities.map((city) =>(
                <CityItem city={city} key={city.id} />
            ))}
        </ul>
    )
}

export default CityList
