Avertissement : un message d'erreur coupera la vérification de la règle en question, le message d'avertissement apparaîtra lui comme une note.

# Objets du type Message

## Message (message)

Le message permet d'afficher un message à l'utilisateur.



# Opérateurs utilisable avec Message

## Avertissement
Envoie un message d'avertissement à l'utilisateur

Type d'opérateur: unaire

Type de sortie: Booléen (vrai)

Paramètres obligatoires: 
* Texte d'avertissement (Text), anglais warningText

Paramètres optionnels: RAS

## Erreur
Envoie un message d'erreur à l'utilisateur et indique que la règle n'est pas validée

Type d'opérateur: unaire

Type de sortie: Booléen (faux)

Paramètres obligatoires: 
* Texte d'erreur (Text), anglais errorText

Paramètres optionnels: RAS
