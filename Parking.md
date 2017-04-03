# Présentation générale

La notion de parking est différente des autres règles. En effet, les règles habituelles vérifient un ensemble de critère sous forme de booléen. 
Ici le but est d'obtenir en sorti deux éléments : 
- un critère de positionnement 
- un nombre de places devant être crées

Chacun des différents paramètres est optionnel, et en cas de non remplissage prendra des valeurs par défaut.

# Format 

![](https://github.com/buildrz/plu-lang/blob/master/Screen%20Shot%202017-04-03%20at%206.15.49%20PM.png?raw=true)

# Explication 

## Position du parking

Cette section permet de paramétrer les proportions de autorisées pour la position de parkings. Par exemple, dans une ville interdisant les parkings en souterrain, c'est dans cette zone là que ce sera indiqué.

## Rampe 

![](https://github.com/buildrz/plu-lang/blob/master/parking%201.jpg?raw=true)

Les quatre premières valeurs sont celles représentées sur le schéma ci-dessus. Elles permettent de définir les pentes autorisées pour l'entrée dans le parking.

![](https://github.com/buildrz/plu-lang/blob/master/parking3.jpg?raw=true)

La cinquième valeur est le rayon de courbure en cas de descente (ou montée dans le cas d'un parking en hauteur) en virage. 

## Dimensions de la place voiture

Cette section contient les information internes au parking lui-même. 
La longueur et la largeur minimales de la place indiquent les dimensions de la place de parking proprement dite. 
Le dégagement est la longueur à laisser libre pour permettre la sortie du véhicule.

Les trois types d'organisations de parkings représentent les manières d'organiser les places dans un parking. 

## Nombre de places de voitures par m² de SP

![](https://github.com/buildrz/plu-lang/blob/master/parking2.jpg?raw=true)

Pour l'utilisation des paramètres de prise en compte de la surface d'un usage, on on considère le graphique ci dessus.
Il représente le cas où il est demandé : "Il faut deux places de parking plus une par tranche entière de 50m² de surface plancher"
Le first step est le nombre initial de place (ici donc 2) et le Default step est le nombre de places à rajouter par tranche de 50m² (ici une place). 
Attention, si la règle indiquait "Il faut deux places de parking plus une par tranche entamée de 50m² de surface plancher", il faudrait prendre un first step de 3 car à partir du premier centimètre carré, il faut créer une place.*

## Logement et logement social

Pour le logement et le logement social, on fonctionne de la même manière, mais on prend ici le nombre de logement et non les mètres carrés.
