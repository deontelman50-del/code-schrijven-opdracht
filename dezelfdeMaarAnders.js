class Kat {
    #naam;
    #kleur;
    #gewicht;
    #leeftijd;
    #geslacht;
    #favorietEten;

    constructor(naam, kleur, gewicht, leeftijd, geslacht, favorietEten) {
        this.#naam = naam;
        this.#kleur = kleur;
        this.#gewicht = gewicht;
        this.#leeftijd = leeftijd;
        this.#geslacht = geslacht;
        this.#favorietEten = favorietEten;
    }

    getNaam() {
        return this.#naam;
    }

    getKleur() {
        return this.#kleur;
    }

    getGewicht() {
        return this.#gewicht;
    }

    getLeeftijd() {
        return this.#leeftijd;
    }

    getGeslacht() {
        return this.#geslacht;
    }

    getFavorietEten() {
        return this.#favorietEten;
    }

    setGewicht(gewicht) {
        this.#gewicht = gewicht;
    }

    setLeeftijd(leeftijd) {
        this.#leeftijd = leeftijd;
    }

    setFavorietEten(favorietEten) {
        this.#favorietEten = favorietEten;
    }
}

const katten = [
    new Kat("Garfield", "Oranje", 6, 5, "Kater", "Lasagne"),
    new Kat("Larry", "Zwart", 2, 3, "Kater", "Tonijn"),
    new Kat("Dumbass", "Tuxedo", 3, 4, "Poes", "Kip"),
    new Kat("Nekomata", "Rood", 35, 7, "Poes", "Zalm"),
    new Kat("Felix", "Tuxedo", 100, 8, "Kater", "Brokjes")
];

function maakOverzicht() {
    return katten.map((kat) => ({
        naam: kat.getNaam(),
        kleur: kat.getKleur(),
        gewicht: kat.getGewicht().toFixed(1).replace(".", ","),
        leeftijd: kat.getLeeftijd(),
        geslacht: kat.getGeslacht(),
        favorietEten: kat.getFavorietEten()
    }));
}

console.table(maakOverzicht());

for (let i = 0; i < katten.length; i++) {
    katten[i].setGewicht(katten[i].getGewicht() * 1.1);
    katten[i].setLeeftijd(katten[i].getLeeftijd() + 1);
}

console.table(maakOverzicht());