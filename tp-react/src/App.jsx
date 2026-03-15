import HelloWorld from './HelloWorld';
import Greeting from './Greeting';
import Profil from './Profil';
import Voiture from './Voiture';
import ListeCourses from './ListeCourses';

function App() {
  const utilisateur = { nom: 'Emma', photo: '/user.png' };
  const coursesFruits = ['Pommes', 'Bananes', 'Oranges'];
  const coursesLegumes = ['Carottes', 'Pommes de terre'];

  return (
    <div>
      <HelloWorld />
      <Greeting prenom="Alice" />
      <Profil utilisateur={utilisateur} taille={150} />

      <h3>Mes Voitures :</h3>
      <Voiture marque="Toyota" modele="Corolla" couleur="Rouge" />
      <Voiture marque="Tesla" modele="Model 3" couleur="Blanche" />
      <Voiture marque="BMW" modele="X5" couleur="Noire" />

      <h3>Listes de courses :</h3>
      <ListeCourses elements={coursesFruits} />
      <ListeCourses elements={coursesLegumes} />
    </div>
  );
}

export default App;