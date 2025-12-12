import freeCodeCampLogo from '../assets/freecodecamp-logo.png';

export default function Logo() {
  return (
      <div className='freecodecamp-logo-contenedor'>
        <img
          className='freecodecamp-logo'
          src={freeCodeCampLogo}
          alt='Logo de freeCodeCamp' />
      </div>
    );
};