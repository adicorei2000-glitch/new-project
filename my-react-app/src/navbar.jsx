import { Link } from 'react-router'

const Navbar = () => {
  return (
    <div style={{display:"flex", justifyContent:"space-evenly", boxSizing:"border-box", padding:"10px"}}>
      <Link to="/Home">
        <div style={{cursor:"pointer", fontSize:"larger"}}>Home</div>
      </Link>
      <Link to="/about">
        <div style={{cursor:"pointer", fontSize:"larger"}}>About</div>
      </Link>
      <Link to="/services">
        <div style={{cursor:"pointer", fontSize:"larger"}}>Services</div>
      </Link>
      <Link to="/contact">
        <div style={{cursor:"pointer", fontSize:"larger"}}>Contact</div>
      </Link>
      <Link to="/portfolio">
        <div style={{cursor:"pointer", fontSize:"larger"}}>Portfolio</div>
      </Link>
    </div>
  )
}

export default Navbar