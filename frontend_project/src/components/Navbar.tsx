
import { Link } from 'react-router-dom';

function Nabar (){
    return (
        <div>
        <nav className="bg-blue-600 text-white shadow-md"></nav>
        <div className="container mx-auto px-4 py-3 flex justify-between item-center"></div>
        <ul>
      <li>
        <Link to = "/" className="hover: text-blue-200 transition " >HOME</Link>
        </li>
        <li>
              <Link to = "/Inventory" className="hover: text-blue-200 transition " >Inventory</Link>
        </li>
        <li>
              <Link to = "/about" className="hover: text-blue-200 transition " >ABOUT</Link>
        </li>
        </ul>
          </div>
    )
}
export default Nabar;