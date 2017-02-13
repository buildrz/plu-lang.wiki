# Description du type
Objets n'ayant que deux valeurs possibles, soit VRAI soit FAUX

# Objets du type Booléen

## Erreur (Error)

Renvoie FAUX et permet d'afficher un texte d'erreur à l'utilisateur.

Paramètres obligatoires:
* Texte à afficher, Texte, anglais: errorText

## Warning (Avertissement)

Renvoie VRAI et permet d'afficher un texte d'information ou de mise en garde à l'utilisateur.

Paramètres obligatoires:
* Texte à afficher, Texte, anglais: warningText

# Opérateurs utilisables avec Booléen

## ET (And)
Si les deux arguments sont vrais, renvoie VRAI, renvoie FAUX sinon.

Type d'opérateur: Binaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## OU (Or)

Si un des deux arguments est VRAI, renvoie VRAI. Renvoie FAUX si les deux arguments sont FAUX.

Type d'opérateur: Binaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## Négation (Negation)
Renvoie FAUX si l'argument est VRAI. Renvoie VRAI si l'argument est FAUX.

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## SI (IF)
Si (Condition) (Alors) (Sinon)
Si l'argument "Condition" est VRAI, renvoie la valeur de l'argument "Alors", sinon renvoie la valeur de "Sinon".

Danger: unique opérateur ternaire du language.

"Sinon" est optionnel, il n'est pas nécessaire de le renseigner.

Type d'opérateur: Ternaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## =
https://github.com/QuelleVille/plu-rules-editor/wiki/Nombre#-7

## ≠
https://github.com/QuelleVille/plu-rules-editor/wiki/Nombre#-8