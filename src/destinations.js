import parisImg from './images/paris.jpg';
import florenceImg from './images/florence.jpg';
import cretaceImg from './images/cretace.jpg';

// Base de données des Missions Temporelles - Classification Niveau 5
export const destinations = [
  {
    id: 1,
    title: "Paris • L'Aube de Fer",
    year: "1889",
    era: "Ère Industrielle",
    coordinates: "48.85°N, 2.35°E // VECTOR: IND-89",
    description: "Infiltration civile lors de l'Exposition Universelle. Assistez à l'activation des premiers réseaux électriques de masse et à l'assemblage final de la Tour de 300 mètres. Une époque d'optimisme technologique sans précédent.",
    image: parisImg,
    price: "2,500 ₮",
    difficulty: 1, // 1 sur 5 (Facile)
    riskLevel: "Faible",
    tags: ["Diplomatie", "Ingénierie", "Romantisme"],
    amenities: ["Costume Victorien", "Monnaie Franc-Or", "Pass VIP Exposition"],
    securityNotes: "Aucune menace majeure détectée. Attention aux pickpockets de Montmartre."
  },
  {
    id: 2,
    title: "Florence • Le Berceau",
    year: "1504",
    era: "Renaissance Italienne",
    coordinates: "43.76°N, 11.25°E // VECTOR: REN-04",
    description: "Immersion politique au sein de la République de Florence. Observez la rivalité silencieuse entre Michel-Ange et Léonard de Vinci. Naviguez les intrigues des Médicis dans une ville en pleine ébullition intellectuelle.",
    image: florenceImg,
    price: "3,200 ₮",
    difficulty: 3, // 3 sur 5 (Moyen)
    riskLevel: "Modéré",
    tags: ["Espionnage", "Art Majeur", "Politique"],
    amenities: ["Tunique de Soie", "Traducteur Latin/Toscan", "Garde du corps discret"],
    securityNotes: "Lames courtes fréquentes. Évitez les débats théologiques publics."
  },
  {
    id: 3,
    title: "Secteur Zéro • Crétacé",
    year: "-66M",
    era: "Mésozoïque Terminal",
    coordinates: "21.16°N, 89.58°W // VECTOR: EXT-66",
    description: "Protocole de survie en milieu hostile. Une expédition scientifique au cœur du Yucatán, quelques semaines avant l'impact de Chicxulub. Observez la mégafaune dans son habitat vierge avant l'extinction massive.",
    image: cretaceImg,
    price: "4,500 ₮",
    difficulty: 5, // 5 sur 5 (Expert)
    riskLevel: "Critique",
    tags: ["Survie", "Xénobiologie", "Adrénaline"],
    amenities: ["Exosquelette léger", "Fusil à impulsion (Non-létal)", "Bunker mobile"],
    securityNotes: "Prédateurs alpha actifs. Camouflage olfactif obligatoire en permanence."
  }
];