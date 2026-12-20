const combattant1 = {
  nom: "Amanite",
  pointsDeVie: 100,
  pvMax: 100,
  attaque: 20,
  precision: 0.68
};

const combattant2 = {
  nom: "Charbonnette",
  pointsDeVie: 120,
  pvMax: 120,
  attaque: 15,
  precision: 0.78
};

let image1 = document.getElementById("image1");
let image2 = document.getElementById("image2");
let journal = document.getElementById("journal");
let resultat = document.getElementById("resultat");

let tour = 1;
let animation = "frappe-a";

function attaqueTouche(combattant) {
  return Math.random() < combattant.precision;
}

function barreDeVie(combattant) {
  let cases = "";
  for (let i = 0; i < 20; i++) {
    if (i < combattant.pointsDeVie / combattant.pvMax * 20) {
      if (combattant.pointsDeVie / combattant.pvMax < 0.3) {
        cases = cases + "<span class='case pleine danger'></span>";
      } else {
        cases = cases + "<span class='case pleine'></span>";
      }
    } else {
      cases = cases + "<span class='case'></span>";
    }
  }
  return cases;
}

function afficherVie() {
  document.getElementById("pv1").innerHTML = combattant1.pointsDeVie;
  document.getElementById("pv2").innerHTML = combattant2.pointsDeVie;
  document.getElementById("barre1").innerHTML = barreDeVie(combattant1);
  document.getElementById("barre2").innerHTML = barreDeVie(combattant2);
}

function attaquer(attaquant, defenseur, imageDefenseur) {
  if (attaqueTouche(attaquant) === true) {
    defenseur.pointsDeVie = defenseur.pointsDeVie - attaquant.attaque;
    if (defenseur.pointsDeVie < 0) {
      defenseur.pointsDeVie = 0;
    }
    imageDefenseur.classList.add(animation);
    return "<p class='touche'> " + attaquant.nom + " touche " + defenseur.nom + " ! Il lui reste " + defenseur.pointsDeVie + " PV</p>";
  } else {
    return "<p class='rate'> " + attaquant.nom + " rate son attaque !</p>";
  }
}

function verifierFin() {
  if (combattant1.pointsDeVie === 0) {
    image1.classList.add("ko");
    resultat.innerHTML = combattant2.nom + " a gagné en " + (tour - 1) + " tours !";
  }
  if (combattant2.pointsDeVie === 0) {
    image2.classList.add("ko");
    resultat.innerHTML = combattant1.nom + " a gagné en " + (tour - 1) + " tours !";
  }
}

function jouerTour() {
  if (combattant1.pointsDeVie > 0 && combattant2.pointsDeVie > 0) {
    image1.classList.remove("frappe-a");
    image1.classList.remove("frappe-b");
    image2.classList.remove("frappe-a");
    image2.classList.remove("frappe-b");

    if (animation === "frappe-a") {
      animation = "frappe-b";
    } else {
      animation = "frappe-a";
    }

    let texte = "<div class='bloc-tour'><p class='tour'>Tour " + tour + "</p>";
    texte = texte + attaquer(combattant1, combattant2, image2);
    if (combattant2.pointsDeVie > 0) {
      texte = texte + attaquer(combattant2, combattant1, image1);
    }
    texte = texte + "</div>";

    journal.innerHTML = texte + journal.innerHTML;

    tour++;
    afficherVie();
    verifierFin();
  }
}

function combatEntier() {
  while (combattant1.pointsDeVie > 0 && combattant2.pointsDeVie > 0) {
    jouerTour();
  }
}

function recommencer() {
  combattant1.pointsDeVie = combattant1.pvMax;
  combattant2.pointsDeVie = combattant2.pvMax;
  tour = 1;
  journal.innerHTML = "";
  resultat.innerHTML = "";
  image1.classList.remove("ko");
  image2.classList.remove("ko");
  afficherVie();
}

document.getElementById("nom1").innerHTML = combattant1.nom;
document.getElementById("nom2").innerHTML = combattant2.nom;
afficherVie();

document.getElementById("boutonTour").addEventListener("click", function () {
  jouerTour();
});

document.getElementById("boutonCombat").addEventListener("click", function () {
  combatEntier();
});

document.getElementById("boutonRecommencer").addEventListener("click", function () {
  recommencer();
});