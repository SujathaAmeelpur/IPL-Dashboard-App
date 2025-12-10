// Write your code here
import {Link} from 'react-router-dom'
import './index.css'

const TeamCard = props => {
  const {teamDetails} = props
  const {id, name, teamImageURL} = teamDetails

  return (
    <li className="team-itam">
      <Link to={`/team-matches/${id}`} className="link">
        <img src={teamImageURL} alt={name} className="team-banner-image" />
        <h1 className="team-title">{name}</h1>
      </Link>
    </li>
  )
}

export default TeamCard
