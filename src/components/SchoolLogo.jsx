import logo from '../assets/logo.png';

export default function SchoolLogo({ size = "w-16 h-16", center = false }) {
  return (
    <img
      src={logo}
      alt="School Logo"
      className={`${size} object-contain ${center ? 'mx-auto' : ''}`}
    />
  );
}
