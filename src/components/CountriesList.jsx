import React from 'react'
import countriesData from '../../countriesData'
import CountryCard from './CountryCard';


function CountriesList() {



  return (
    <div className="countries-container">
    
   { countriesData.map((country)=>{
    // console.log(country.name.common);
     return <CountryCard
      key={country.name.comon}
      name={country.name.common}
      flag={country.flags.svg}
      population={country.population.toLocaleString(
      'en-IN'
     )}
     region={country.region}
     capital={country.capital?.[0]}// optional chainning if empty then it save from error
     />
   })
  }
    
    </div>
  )
}

export default CountriesList
