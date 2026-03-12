const questions = {
  "Culture Générale": [
    { question: "Quelle est la capitale de l'Australie ?", options: ["Sydney", "Melbourne", "Canberra", "Perth"], answer: "Canberra" },
    { question: "Combien de continents y a-t-il ?", options: ["5", "6", "7", "8"], answer: "7" },
    { question: "Quel est le plus grand pays du monde ?", options: ["Canada", "Chine", "USA", "Russie"], answer: "Russie" },
    { question: "Quelle langue est la plus parlée au monde ?", options: ["Anglais", "Espagnol", "Mandarin", "Hindi"], answer: "Mandarin" },
    { question: "Combien de couleurs dans l'arc-en-ciel ?", options: ["5", "6", "7", "8"], answer: "7" }
  ],
  "Sport": [
    { question: "Combien de joueurs dans une équipe de foot ?", options: ["10", "11", "12", "9"], answer: "11" },
    { question: "Dans quel sport utilise-t-on un volant ?", options: ["Tennis", "Squash", "Badminton", "Ping-pong"], answer: "Badminton" },
    { question: "Combien de sets pour gagner à Wimbledon (hommes) ?", options: ["2", "3", "4", "5"], answer: "3" },
    { question: "Quel pays a gagné le plus de Coupes du Monde de foot ?", options: ["Allemagne", "Argentine", "Brésil", "France"], answer: "Brésil" },
    { question: "Quelle est la distance d'un marathon ?", options: ["40 km", "42,195 km", "45 km", "38 km"], answer: "42,195 km" }
  ],
  "Histoire": [
    { question: "En quelle année la Révolution française a-t-elle eu lieu ?", options: ["1776", "1789", "1799", "1815"], answer: "1789" },
    { question: "Qui était le premier président des États-Unis ?", options: ["Abraham Lincoln", "Thomas Jefferson", "George Washington", "John Adams"], answer: "George Washington" },
    { question: "Quelle guerre s'est terminée en 1945 ?", options: ["Guerre de Corée", "Guerre du Vietnam", "Première Guerre mondiale", "Deuxième Guerre mondiale"], answer: "Deuxième Guerre mondiale" },
    { question: "Qui a découvert l'Amérique en 1492 ?", options: ["Vasco de Gama", "Magellan", "Christophe Colomb", "Marco Polo"], answer: "Christophe Colomb" },
    { question: "Quelle civilisation a construit les pyramides ?", options: ["Romaine", "Grecque", "Mésopotamienne", "Égyptienne"], answer: "Égyptienne" }
  ],
  "Géographie": [
    { question: "Quel est le plus long fleuve du monde ?", options: ["Amazone", "Nil", "Mississippi", "Yangtsé"], answer: "Nil" },
    { question: "Dans quel pays se trouve le Mont Everest ?", options: ["Inde", "Tibet/Népal", "Chine", "Bhoutan"], answer: "Tibet/Népal" },
    { question: "Quelle est la capitale du Japon ?", options: ["Osaka", "Kyoto", "Tokyo", "Hiroshima"], answer: "Tokyo" },
    { question: "Quel est le plus grand océan ?", options: ["Atlantique", "Indien", "Arctique", "Pacifique"], answer: "Pacifique" },
    { question: "Combien de pays en Afrique ?", options: ["44", "54", "64", "74"], answer: "54" }
  ],
  "Informatique / Tech": [
    { question: "Que signifie CPU ?", options: ["Central Processing Unit", "Computer Power Unit", "Core Processing Unit", "Central Power Unit"], answer: "Central Processing Unit" },
    { question: "Quel langage tourne dans le navigateur ?", options: ["Python", "Java", "JavaScript", "C++"], answer: "JavaScript" },
    { question: "Que signifie HTTP ?", options: ["HyperText Transfer Protocol", "High Tech Transfer Process", "HyperText Transmission Program", "Home Tool Transfer Protocol"], answer: "HyperText Transfer Protocol" },
    { question: "Qui a fondé Apple ?", options: ["Bill Gates", "Elon Musk", "Steve Jobs", "Mark Zuckerberg"], answer: "Steve Jobs" },
    { question: "Quel hook React gère l'état ?", options: ["useEffect", "useRef", "useContext", "useState"], answer: "useState" }
  ],
  "Cinema / Séries": [
    { question: "Qui joue Iron Man dans Marvel ?", options: ["Chris Evans", "Robert Downey Jr.", "Chris Hemsworth", "Mark Ruffalo"], answer: "Robert Downey Jr." },
    { question: "Dans quel film trouve-t-on Simba ?", options: ["Bambi", "Tarzan", "Le Roi Lion", "La Belle et la Bête"], answer: "Le Roi Lion" },
    { question: "Quelle série se passe à Hawkins ?", options: ["Dark", "The OA", "Stranger Things", "Black Mirror"], answer: "Stranger Things" },
    { question: "Qui réalise les films Star Wars originaux ?", options: ["Steven Spielberg", "James Cameron", "George Lucas", "Ridley Scott"], answer: "George Lucas" },
    { question: "Dans Titanic, qui joue Rose ?", options: ["Keira Knightley", "Kate Winslet", "Natalie Portman", "Scarlett Johansson"], answer: "Kate Winslet" }
  ],
  "Musique": [
    { question: "Quel groupe a chanté Bohemian Rhapsody ?", options: ["The Beatles", "Led Zeppelin", "Queen", "Rolling Stones"], answer: "Queen" },
    { question: "Combien de notes dans une gamme ?", options: ["5", "6", "7", "8"], answer: "7" },
    { question: "Quel instrument a 88 touches ?", options: ["Orgue", "Piano", "Accordéon", "Synthétiseur"], answer: "Piano" },
    { question: "De quel pays vient le reggae ?", options: ["Cuba", "Brésil", "Jamaïque", "Trinidad"], answer: "Jamaïque" },
    { question: "Qui est surnommé le King of Pop ?", options: ["Elvis Presley", "Prince", "Michael Jackson", "David Bowie"], answer: "Michael Jackson" }
  ]
};

export default questions;