import PropTypes from 'prop-types';

function Profil({ utilisateur, taille }) {
  return (
    <div style={{ marginTop: '20px' }}>
      <img src={utilisateur.photo} alt={utilisateur.nom} width={taille} />
      <p>Nom : {utilisateur.nom}</p>
    </div>
  );
}

Profil.propTypes = {
  utilisateur: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    photo: PropTypes.string.isRequired,
  }).isRequired,
  taille: PropTypes.number,
};

Profil.defaultProps = {
  taille: 100,
};

export default Profil;