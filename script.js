// =====================================================
// MATCHS PHASE DE GROUPES 2026
// =====================================================
const matchs = [
  // Groupe A
  { id: "A1", equipe1: "Mexique", equipe2: "Afrique du Sud" },
  { id: "A2", equipe1: "Corée du Sud", equipe2: "Barragiste européen voie D" },
  { id: "A3", equipe1: "Mexique", equipe2: "Corée du Sud" },
  { id: "A4", equipe1: "Barragiste européen voie D", equipe2: "Afrique du Sud" },
  { id: "A5", equipe1: "Mexique", equipe2: "Barragiste européen voie D" },
  { id: "A6", equipe1: "Afrique du Sud", equipe2: "Corée du Sud" },

  // Groupe B
  { id: "B1", equipe1: "Canada", equipe2: "Suisse" },
  { id: "B2", equipe1: "Qatar", equipe2: "Barragiste européen voie A" },
  { id: "B3", equipe1: "Canada", equipe2: "Qatar" },
  { id: "B4", equipe1: "Suisse", equipe2: "Barragiste européen voie A" },
  { id: "B5", equipe1: "Canada", equipe2: "Barragiste européen voie A" },
  { id: "B6", equipe1: "Suisse", equipe2: "Qatar" },

  // Groupe C
  { id: "C1", equipe1: "Brésil", equipe2: "Maroc" },
  { id: "C2", equipe1: "Haïti", equipe2: "Écosse" },
  { id: "C3", equipe1: "Brésil", equipe2: "Haïti" },
  { id: "C4", equipe1: "Maroc", equipe2: "Écosse" },
  { id: "C5", equipe1: "Écosse", equipe2: "Brésil" },
  { id: "C6", equipe1: "Maroc", equipe2: "Haïti" },

  // Groupe D
  { id: "D1", equipe1: "États-Unis", equipe2: "Paraguay" },
  { id: "D2", equipe1: "Australie", equipe2: "Barragiste européen voie C" },
  { id: "D3", equipe1: "États-Unis", equipe2: "Australie" },
  { id: "D4", equipe1: "Paraguay", equipe2: "Barragiste européen voie C" },
  { id: "D5", equipe1: "États-Unis", equipe2: "Barragiste européen voie C" },
  { id: "D6", equipe1: "Paraguay", equipe2: "Australie" },

  // Groupe E
  { id: "E1", equipe1: "Allemagne", equipe2: "Équateur" },
  { id: "E2", equipe1: "Côte d’Ivoire", equipe2: "Curaçao" },
  { id: "E3", equipe1: "Allemagne", equipe2: "Côte d’Ivoire" },
  { id: "E4", equipe1: "Équateur", equipe2: "Curaçao" },
  { id: "E5", equipe1: "Allemagne", equipe2: "Curaçao" },
  { id: "E6", equipe1: "Équateur", equipe2: "Côte d’Ivoire" },

  // Groupe F
  { id: "F1", equipe1: "Pays-Bas", equipe2: "Japon" },
  { id: "F2", equipe1: "Tunisie", equipe2: "Barragiste européen voie B" },
  { id: "F3", equipe1: "Pays-Bas", equipe2: "Tunisie" },
  { id: "F4", equipe1: "Japon", equipe2: "Barragiste européen voie B" },
  { id: "F5", equipe1: "Pays-Bas", equipe2: "Barragiste européen voie B" },
  { id: "F6", equipe1: "Japon", equipe2: "Tunisie" },

  // Groupe G
  { id: "G1", equipe1: "Belgique", equipe2: "Égypte" },
  { id: "G2", equipe1: "Iran", equipe2: "Nouvelle-Zélande" },
  { id: "G3", equipe1: "Belgique", equipe2: "Iran" },
  { id: "G4", equipe1: "Égypte", equipe2: "Nouvelle-Zélande" },
  { id: "G5", equipe1: "Belgique", equipe2: "Nouvelle-Zélande" },
  { id: "G6", equipe1: "Égypte", equipe2: "Iran" },

  // Groupe H
  { id: "H1", equipe1: "Espagne", equipe2: "Uruguay" },
  { id: "H2", equipe1: "Arabie Saoudite", equipe2: "Cap-Vert" },
  { id: "H3", equipe1: "Espagne", equipe2: "Arabie Saoudite" },
  { id: "H4", equipe1: "Uruguay", equipe2: "Cap-Vert" },
  { id: "H5", equipe1: "Espagne", equipe2: "Cap-Vert" },
  { id: "H6", equipe1: "Uruguay", equipe2: "Arabie Saoudite" },

  // Groupe I
  { id: "I1", equipe1: "France", equipe2: "Sénégal" },
  { id: "I2", equipe1: "Norvège", equipe2: "Barragiste intercontinental voie 2" },
  { id: "I3", equipe1: "France", equipe2: "Norvège" },
  { id: "I4", equipe1: "Sénégal", equipe2: "Barragiste intercontinental voie 2" },
  { id: "I5", equipe1: "France", equipe2: "Barragiste intercontinental voie 2" },
  { id: "I6", equipe1: "Sénégal", equipe2: "Norvège" },

  // Groupe J
  { id: "J1", equipe1: "Argentine", equipe2: "Algérie" },
  { id: "J2", equipe1: "Autriche", equipe2: "Jordanie" },
  { id: "J3", equipe1: "Argentine", equipe2: "Autriche" },
  { id: "J4", equipe1: "Algérie", equipe2: "Jordanie" },
  { id: "J5", equipe1: "Argentine", equipe2: "Jordanie" },
  { id: "J6", equipe1: "Algérie", equipe2: "Autriche" },

  // Groupe K
  { id: "K1", equipe1: "Portugal", equipe2: "Colombie" },
  { id: "K2", equipe1: "Ouzbékistan", equipe2: "Barragiste intercontinental voie 1" },
  { id: "K3", equipe1: "Portugal", equipe2: "Ouzbékistan" },
  { id: "K4", equipe1: "Colombie", equipe2: "Barragiste intercontinental voie 1" },
  { id: "K5", equipe1: "Portugal", equipe2: "Barragiste intercontinental voie 1" },
  { id: "K6", equipe1: "Colombie", equipe2: "Ouzbékistan" },

  // Groupe L
  { id: "L1", equipe1: "Angleterre", equipe2: "Croatie" },
  { id: "L2", equipe1: "Ghana", equipe2: "Panama" },
  { id: "L3", equipe1: "Angleterre", equipe2: "Ghana" },
  { id: "L4", equipe1: "Croatie", equipe2: "Panama" },
  { id: "L5", equipe1: "Angleterre", equipe2: "Panama" },
  { id: "L6", equipe1: "Croatie", equipe2: "Ghana" }
];

// =====================================================
// RESULTATS REELS (à remplir quand connus)
// =====================================================
const resultatsReels = {
  "A1": { score1: 2, score2: 1 },
  "A2": { score1: 0, score2: 0 },
  "A3": { score1: 1, score2: 3 },
  "A4": { score1: 2, score2: 2 },
  "A5": { score1: 0, score2: 1 },
  "A6": { score1: 1, score2: 0 }
  // … compléter pour tous les matchs
};

// =====================================================
// FORMAT NOM POUR LOGOS
// =====================================================
function formatName(name) {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ /g,"_");
}

// =====================================================
// AFFICHER MATCHS PAR GROUPE
// =====================================================
function afficherMatchs() {
  const container = document.getElementById("matches");
  container.innerHTML = "";

  const groupes = {};
  matchs.forEach(match => {
    const groupe = match.id.charAt(0);
    if(!groupes[groupe]) groupes[groupe] = [];
    groupes[groupe].push(match);
  });

  for(const groupe in groupes){
    const titre = document.createElement("h3");
    titre.textContent = `Groupe ${groupe}`;
    titre.style.textAlign = "center";
    titre.style.marginTop = "20px";
    container.appendChild(titre);

    const groupeDiv = document.createElement("div");
    groupeDiv.className = "groupe-matches";

    groupes[groupe].forEach(match => {
      const div = document.createElement("div");
      div.className = "match";
      div.innerHTML = `
        <strong>
          <img src="images/${formatName(match.equipe1)}.png" alt="${match.equipe1}">
          ${match.equipe1} vs
          <img src="images/${formatName(match.equipe2)}.png" alt="${match.equipe2}">
          ${match.equipe2}
        </strong>
        <input type="number" id="${match.id}-1" min="0"> -
        <input type="number" id="${match.id}-2" min="0">
        <span id="${match.id}-resultat"></span>
        <span id="${match.id}-points"></span>
        <span id="${match.id}-score-reel"></span>
      `;
      groupeDiv.appendChild(div);
    });

    container.appendChild(groupeDiv);
  }
}

// =====================================================
// CALCULER POINTS ET SCORE REEL
// =====================================================
function calculerPoints() {
  const pseudo = document.getElementById("pseudo").value.trim();
  let totalPoints = 0;

  matchs.forEach(match => {
    const prono1 = parseInt(document.getElementById(`${match.id}-1`).value);
    const prono2 = parseInt(document.getElementById(`${match.id}-2`).value);
    const resultatSpan = document.getElementById(`${match.id}-resultat`);
    const pointsSpan = document.getElementById(`${match.id}-points`);
    const scoreReelSpan = document.getElementById(`${match.id}-score-reel`);

    resultatSpan.textContent = "";
    pointsSpan.textContent = "";
    scoreReelSpan.textContent = "";

    if(isNaN(prono1) || isNaN(prono2)) return;

    const scoreReel = resultatsReels[match.id];
    if(scoreReel){
      scoreReelSpan.textContent = `Score réel : ${scoreReel.score1} - ${scoreReel.score2}`;
      scoreReelSpan.style.marginLeft = "10px";
      scoreReelSpan.style.fontWeight = "bold";
      scoreReelSpan.style.color = "#333";
    }

    let points = 0;
    if(scoreReel){
      if(prono1 === scoreReel.score1 && prono2 === scoreReel.score2) points = 5; // score exact
      else if((prono1 - prono2) * (scoreReel.score1 - scoreReel.score2) > 0 ||
              (prono1 === prono2 && scoreReel.score1 === scoreReel.score2)) points = 3; // bon résultat
      else points = 0; // faux
    }

    // Badge couleur
    if(points === 5) resultatSpan.className = "bon-score";
    else if(points === 3) resultatSpan.className = "bon-vainqueur";
    else resultatSpan.className = "faux";

    resultatSpan.textContent = "";
    pointsSpan.textContent = `→ ${points} pt(s)`;
    totalPoints += points;
  });

  document.getElementById("totalPoints").textContent =
    `${pseudo} — Total : ${totalPoints} pts`;
}

// =====================================================
// SUBMIT FORMULAIRE
// =====================================================
document.getElementById("formProno").addEventListener("submit", function(event){
  event.preventDefault();
  calculerPoints();
});

// =====================================================
// RESET
// =====================================================
document.getElementById("resetBtn").addEventListener("click", function(){
  if(confirm("Réinitialiser les pronostics ?")){
    location.reload();
  }
});

// =====================================================
// AU CHARGEMENT
// =====================================================
window.addEventListener("load", function(){
  afficherMatchs();
});
