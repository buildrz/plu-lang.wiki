# Règles classiques

## Est derrière un autre bâtiment, bâtiment de second ordre
["isBehindAnotherBuilding",["footprint","thisBuilding",null,null,null],["parcelBorderByType","thisParcel",1,0,0,null]] 

On précise par rapport à quoi le bâtiment "est derrière un autre bâtiment"

## Utilisation de Tel que
["and",["isEqual",["proportionOfNew","thisBuilding",1,0,1,0,0,null,null,1,null],["NO_OPERATOR",0]],["isEmpty",["listFilter",["edges",["footprint","thisBuilding",null,null,null]],["and",["intersects","element",["parcelBorderByType","thisParcel",0,1,1,null]],["isSuperior",["maxHeight","element"],["NO_OPERATOR",4]]]]]]

Le morceau de règle traduit est "les constructions ne sont pas destinées à l'habitation, à l'industrie ou aux bureaux et leur hauteur maximum ne dépasse pas 4 m en limite de propriété."

Pour l'utilisation d'un Tel que, faisant référence à l'élément au dessus on utilise "élément".

## Utilisation et rédaction d'un gabarit partant de certaines bordures
["allOf",["parcelBorderByType","thisParcel",0,1,1,null],["or",["isEqualOrChild",["neighboringParcelZoning","element"],["aZoning","aZoneToBe","UC"]],["isUnderMaximalEnvelope","thisBuilding","element","[0;0][longueurParcelle;longueurParcelle]",null,null,null]]]

Le morceau de règle traduit est "Tout point du bâtiment est à une distance supérieur ou égale à sa hauteur des bordures ne séparant pas la parcelle d'une parcelle de la zone UC". 

La gestion de la règle se fait bordure par bordure, ici on teste bordure par bordure si de l'autre coté il y a une zone UC derrière, et si ce n'est pas le cas on impose d'être en dessous du gabarit.

# Questions fréquentes

## Comment lier différents éléments d'une même règle