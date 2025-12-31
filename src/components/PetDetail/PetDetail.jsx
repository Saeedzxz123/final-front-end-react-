import { useState, useEffect } from "react"
import * as petService from '../../services/petService'
import { Link, useParams, useNavigate } from "react-router"

function PetDetail(props) {
  const {findPetToUpdate, deleteOnePet} = props;
  const [pet, setPet] = useState(null)
  const { id } = useParams()
  const navigate = useNavigate()
  const handleDelete = async ()=> {
    const deletedPet = await petService.deletePet(id)

    if(deletedPet){
    deleteOnePet(id)
    navigate ('/')
    }
    else{
      console.log('there is something wrong')
    }
  }

  useEffect(
    () => {
      const getOnePet = async (id) => {
        const pet = await petService.show(id)
        setPet(pet)
      }

      if(id) getOnePet(id)
    }, [id]
  )

  if(!id) return <h1>Loading...</h1>
  if (!pet) return <h1>Loading..</h1>

  return (
    <div>
      <h1>{pet.name}</h1>
      <h4>{pet.age}</h4>
      <p>{pet.breed}</p>
      <div>
        <Link onClick={()=>  findPetToUpdate(id) } to={`/pets/${id}/update`}>Edit</Link>
        <br/>{' '} <br/>
        <Link to={`/pets/${id}/edit`}>NEW Edit</Link>
        <br/>{' '} <br/>
        <button onClick={()=> handleDelete(id)} >Delete Pet</button>
      </div>
    </div>
  )
}

export default PetDetail