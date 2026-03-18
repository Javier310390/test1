
import React, {useState} from 'react'
import DemandA1 from './components/DemandA1'
export default function App(){
  const [roles]=useState([{id:'AGT'},{id:'SPECIALIST'},{id:'SUP'}])
  const [shifts]=useState([{id:'M'},{id:'T'},{id:'N'}])
  const [demand,setDemand]=useState([])
  return (<div><h1>Vueling Planning Shifts - A1 Final</h1><DemandA1 roles={roles} shifts={shifts} demand={demand} setDemand={setDemand}/></div>)
}
