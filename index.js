
    // ==========================================
    // 1. IMPORTATION DES MODULES
    // ==========================================

    // Importer Mongoose pour communiquer avec MongoDB
    import mongoose from "mongoose";

    // Importer dotenv pour lire le fichier .env
    import dotenv from "dotenv";

    // Charger les variables d'environnement
    dotenv.config();


    // ==========================================
    // 2. CRÉATION DU SCHEMA PERSON
    // ==========================================

    // Définir la structure d'une personne
    const personSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    age: Number,
    favoriteFoods: [String]
    });


    // ==========================================
    // 3. CRÉATION DU MODEL PERSON
    // ==========================================

    // Créer le modèle Person à partir du schéma
    const Person = mongoose.model("Person", personSchema);


    // ==========================================
    // 4. CONNEXION À MONGODB
    // ==========================================

    // Fonction pour connecter l'application à MongoDB
    async function connectDB() {
    try {
        // Lire l'URI MongoDB depuis le fichier .env
        const uri = process.env.MONGO_URI;

        // Vérifier que l'URI existe
        if (!uri) {
        throw new Error("MONGO_URI est introuvable dans le fichier .env");
        }

        // Connecter Mongoose à MongoDB
        await mongoose.connect(uri);

        console.log("Connexion MongoDB réussie !");


        // ==========================================
        // 5. CRÉER ET SAUVEGARDER UNE PERSONNE
        // ==========================================

        const person = new Person({
        name: "Ibrahima",
        age: 30,
        favoriteFoods: ["riz", "hamburger", "poisson"]
        });

        const savedPerson = await person.save();

        console.log("Personne enregistrée :", savedPerson);


        // ==========================================
        // 6. CRÉER PLUSIEURS PERSONNES
        // ==========================================

        const arrayOfPeople = [
        {
            name: "Fatou",
            age: 25,
            favoriteFoods: ["thiéboudienne", "yassa"]
        },
        {
            name: "Moussa",
            age: 32,
            favoriteFoods: ["hamburger", "pizza"]
        },
        {
            name: "Aminata",
            age: 28,
            favoriteFoods: ["riz", "poisson", "burritos"]
        },
        {
            name: "Mary",
            age: 27,
            favoriteFoods: ["salade", "poisson"]
        }
        ];

        // Enregistrer plusieurs personnes avec create()
        const people = await Person.create(arrayOfPeople);

        console.log("Personnes créées :", people);


        // ==========================================
        // 7. RECHERCHER PLUSIEURS PERSONNES AVEC FIND()
        // ==========================================

        // Nom utilisé comme critère de recherche
        const personName = "Fatou";

        const foundPeople = await Person.find({
        name: personName
        });

        console.log("Personnes trouvées avec find() :", foundPeople);


        // ==========================================
        // 8. RECHERCHER UNE SEULE PERSONNE AVEC FINDONE()
        // ==========================================

        // Aliment utilisé comme critère de recherche
        const food = "hamburger";

        const foundPerson = await Person.findOne({
        favoriteFoods: food
        });

        console.log("Personne trouvée avec findOne() :", foundPerson);


        // ==========================================
        // 9. RECHERCHER UNE PERSONNE PAR SON ID
        // ==========================================

        const personId = savedPerson._id;

        const foundPersonById = await Person.findById(personId);

        console.log("Personne retrouvée par ID :", foundPersonById);


        // ==========================================
        // 10. MODIFIER UNE PERSONNE AVEC FIND BY ID ET SAVE
        // ==========================================

        const personToUpdate = await Person.findById(personId);

        if (personToUpdate) {

        // Ajouter hamburger à la liste des aliments préférés
        personToUpdate.favoriteFoods.push("hamburger");

        const updatedPerson = await personToUpdate.save();

        console.log("Personne modifiée :", updatedPerson);

        } else {
        console.log("Personne introuvable !");
        }


        // ==========================================
        // 11. RECHERCHER ET MODIFIER AVEC FINDONEANDUPDATE
        // ==========================================

        const updatedPersonWithFindOne = await Person.findOneAndUpdate(
        { name: personName },
        { $set: { age: 20 } },
        { new: true }
        );

        console.log(
        "Personne après findOneAndUpdate :",
        updatedPersonWithFindOne
        );


        // ==========================================
        // 12. EFFECTUER UNE REQUÊTE CHAÎNÉE
        // ==========================================

        // Rechercher les personnes qui aiment les burritos
        const results = await Person.find({
        favoriteFoods: "burritos"
        })

        // Trier par ordre alphabétique
        .sort({ name: 1 })

        // Limiter les résultats à deux personnes
        .limit(2)

        // Masquer le champ age
        .select("-age")

        // Exécuter la requête
        .exec();

        console.log("Résultats de la requête chaînée :", results);


        // ==========================================
        // 13. SUPPRIMER UNE PERSONNE PAR SON ID
        // ==========================================

        // Équivalent moderne de findByIdAndRemove()
        const deletedPerson = await Person.findByIdAndDelete(personId);

        console.log("Personne supprimée :", deletedPerson);


        // ==========================================
        // 14. SUPPRIMER PLUSIEURS PERSONNES
        // ==========================================

        // Équivalent moderne de Model.remove()
        // Supprimer toutes les personnes dont le nom est Mary
        const deleteResult = await Person.deleteMany({
        name: "Mary"
        });

        console.log(
        "Nombre de personnes Mary supprimées :",
        deleteResult.deletedCount
        );


    } catch (error) {

        // Afficher l'erreur en cas d'échec
        console.error("Erreur :", error.message);

    } finally {

        // Fermer proprement la connexion à MongoDB
        await mongoose.connection.close();

        console.log("Connexion MongoDB fermée.");
    }
    }


    // ==========================================
    // 15. LANCEMENT DU PROGRAMME
    // ==========================================

    // Appeler la fonction de connexion
    connectDB();
