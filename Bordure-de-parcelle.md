# Description du type

# Opérateurs utilisables avec Bordure de parcelle
## Zonage de la parcelle voisine (pour bordures séparatives seulement) (neighboringParcelZoning)
Le zonage de la parcelle voisine se trouvant de l'autre coté de la bordure considérée.

## Largeur max de la voie, pour bordure publique (roadWidth)
Si la bordure est publique, renvoie la largeur de la voie. Sinon, renvoie 0.

## Constitue un coin (isOnAngle)
Sélectionne les bordures publiques constituant un angle.

## Bâtiments contigus derrière bordure (contiguousBuildingsBehind)
Renvoie la liste des bâtiments voisins implantés sur la bordure considérée.

## Est une bordure latérale (isSideBorder)
Utilisable uniquement dans un onglet "bordure", sur l'objet _La bordure_. Renvoie VRAI si la bordure considérée est une bordure latérale.

## Est une bordure arrière (isBackBorder)
Utilisable uniquement dans un onglet "bordure", sur l'objet _La bordure_. Renvoie VRAI si la bordure considérée est une bordure arrière.

## Axe de la voie correspondante (pour bordure publique) (roadAxisOp)
Renvoie l'axe de la voie correspondante, ne fonctionne qu'avec les bordures publiques.

## Alignement opposé (pour bordure publique) (oppositePublicBorderOp)
Renvoie la bordure constituant l'alignement opposé, ne fonctionne qu'avec les bordures publiques.

## Est occupé par des bâtiments alignés (borderOccupiedByBuildings)
Permet de définir sur quelles proportions maximale et minimale la bordure doit être occupée par des bâtiments alignés pour que l'argument renvoie VRAI.