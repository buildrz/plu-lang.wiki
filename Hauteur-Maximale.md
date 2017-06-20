# Description du type

# Opérateurs utilisables avec Hauteur Maximale
## En cas de croisement bonus de hauteur de X% sur Y mètres (In case of crossroads height bonus of X% over Y meters)
En cas de parcelle situé à l'angle de deux voies, un bonus de hauteur de X% peut être accordé sur une longueur de Y mètres autour de l'angle de la parcelle.

Type d'opérateur: Unaire

Type de sortie: Hauteur Maximale

Paramètres obligatoires: 
* Bonus de hauteur (<1), Nombre, anglais: heightBonus
* Distance depuis le coin (m), Nombre, anglais: radiusAroundCorner

Paramètres optionnels: RAS

## En cas de croisement prendre la voie la plus avantageuse sur X mètres (In case of crossroads  advantageous height over X meters)
En cas de parcelle situé à l'angle de deux voies, la hauteur définie sur la voie la plus large peut être appliquée sur la voie la moins large sur une longueur de X mètres.

Type d'opérateur: Unaire

Type de sortie: Hauteur Maximale

Paramètres obligatoires: 
* Distance depuis le coin, Fonction, Variables: ['minRoadWidth'], anglais: distanceFromAngle

Paramètres optionnels: RAS

## Bonus de hauteur en cas de croisement
En cas de parcelle situé à l'angle de deux voies, la hauteur définie sur la voie la plus large peut être appliquée sur la voie la moins large sur une longueur de X mètres.

Type d'opérateur: Unaire

Type de sortie: Hauteur Maximale

Paramètres obligatoires: RAS

Paramètres optionnels: 
* Distance depuis le coin, Nombre, anglais: distanceFromAngle
* Bonus de hauteur en proportion, Nombre, anglais : Height Bonus (proportion)
* Bonus de hauteur, Nombre, anglais : Height Bonus


## Calcul de la hauteur par section pour terrain en pente
https://github.com/buildrz/plu-lang/wiki/B%C3%A2timent#calcul-de-la-hauteur-par-sections-pour-terrain-en-pente-height-computation-for-parcels-with-a-slope

## Somme de liste
https://github.com/buildrz/plu-lang/wiki/Nombre#somme-de-liste-list-sum

## Minimum de la liste
https://github.com/buildrz/plu-lang/wiki/Nombre#minimum-de-la-liste

## Maximum de la liste
https://github.com/buildrz/plu-lang/wiki/Nombre#maximum-de-la-liste

## +
https://github.com/buildrz/plu-lang/wiki/Nombre#

## -
https://github.com/buildrz/plu-lang/wiki/Nombre#-

## /
https://github.com/buildrz/plu-lang/wiki/Nombre#-1

## *
https://github.com/buildrz/plu-lang/wiki/Nombre#-2

## <
https://github.com/buildrz/plu-lang/wiki/Nombre#-3

## >
https://github.com/buildrz/plu-lang/wiki/Nombre#-4

## <=
https://github.com/buildrz/plu-lang/wiki/Nombre#-5

## >=
https://github.com/buildrz/plu-lang/wiki/Nombre#-6

## =
https://github.com/buildrz/plu-lang/wiki/Nombre#-7

## ≠
https://github.com/buildrz/plu-lang/wiki/Nombre#-8
