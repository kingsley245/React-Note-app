import { Link } from 'react-router';

const Header = () => {
  return (
    <div className="header text-white top-0 z-50  flex justify-between items-center cursor-pointer">
      <h1 className="">NOTE APP</h1>
      <h1>
        <Link to="./learMore"> Learn More</Link>
      </h1>
    </div>
  );
};

export default Header;
