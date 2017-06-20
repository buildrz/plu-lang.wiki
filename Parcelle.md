# Description du type

# Objets du type Parcelle
### Cette parcelle (This parcel)
La parcelle courante

# Opérateurs utilisables avec Parcelle

## Hauteur sur une partie de la parcelle
Cette règle s'applique d'un manière proche de celle d'un CES, on limite la hauteur sur une proportion de parcelle comme on limite la surface des empreintes lors d'un CES. 

Type d'opérateur: Binaire

Type de sortie: Booléen

Paramètres obligatoires:

* Proportion de la parcelle, Nombre, anglais : part of the parcel
* Hauteur de cette partie de la parcelle, Nombre, anglais : height of this parcel part

Paramètres optionnels: 

* Hauteur de l'autre partie de la parcelle, Nombre, anglais : height of the other parcel part
* Index de hauteur utilisé, Nombre, anglais : height type

## Zonage
Renvoit le zonage de cette parcelle.

Type d'opérateur: Unaire

Type de sortie: Zonage

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## Est en angle (Is angled)
Renvoie VRAI si la parcelle est à l'angle de deux voies. (Renvoie FAUX pour les parcelles qui sont juste traversantes, mais pas en angle).

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## Bordure par type (PLA) (Parcel border by type)
Renvoit la liste des bordures de la parcelle selon les paramètres cochés par l'utilisateur (publique, latérale, arrière)

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: 
* Publique, Booléen, anglais : front 
* Latérale, Booléen, anglais : side 
* Arrière, Booléen, anglais : back 

Paramètres optionnels:
* méthode pour distinguer limites arrières, Text, anglais : backComputationMethod

## Prescriptions graphiques linéaire de cette parcelle (Linear graphic requirements on the parcel)
Renvoie la liste des lignes issus des prescriptions graphiques linéaires à proximité de cette parcelle et dont le label et/ou le type correspond à celui précisé en paramètre.

Le type doit faire partie du dictionnaire des types. Le label est libre, il permet de différencier deux éléments ayant le même type, par exemple deux marges de recul.

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: RAS

Paramètres optionnels (au moins un):
* Label, Text, anglais: label
* Type, Text, anglais: type

## Prescriptions graphiques surfaciques de cette parcelle (Areal graphic requirements on the parcel)
Renvoie la liste des surfaces issus des prescriptions graphiques surfaciques à proximité de cette parcelle et dont le label et/ou le type correspond à celui précisé en paramètre.

Le type doit faire partie du dictionnaire des types. Le label est libre, il permet de différencier deux éléments ayant le même type, par exemple deux avec un dépassement de hauteur autorisé.

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: RAS

Paramètres optionnels (au moins un):
* Label, Text, anglais: label
* Type, Text, anglais: type


## Prescriptions graphiques ponctuelles de cette parcelle (Punctual graphic requirements on the parcel)
Renvoie la liste des points issus des prescriptions graphiques ponctuelles à proximité de cette parcelle et dont le label et/ou le type correspond à celui précisé en paramètre.

Le type doit faire partie du dictionnaire des types. Le label est libre, il permet de différencier deux éléments ayant le même type, par exemple éléments de paysage à protéger.

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: RAS

Paramètres optionnels (au moins un):
* Label, Text, anglais: label
* Type, Text, anglais: type

## Bande de constructibilité en mètres carrés (Constructability band given in square meters)
La bande de constructibilité exprimée en m² de surface 

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: 
* Superficie, Nombre, anglais: surface

Paramètres optionnels: RAS 

## Bande de constructibilité (Constructibility band)
La bande de constructibilité définie par sa profondeur min et max à partir de la limite publique 

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: 
* Profondeur max, Nombre, anglais: stopDepth

Paramètres optionnels: 
* Profondeur min, Nombre, anglais: startDepth

## Bande de constructibilité dynamique (Dynamic constructability band)
La bande de constructibilité commençant au point du bâtiment le plus proche de la limite publique

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: 
* Profondeur max, Nombre, anglais: stopDepth

Paramètres optionnels: RAS

## Bande de constructibilité définie par document graphique (Constructability band specified by graphic document)
La bande de constructibilité est définie par le document graphique

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: RAS

Paramètres optionnels (au moins un):
* Label, Text, anglais: label
* Type, Text, anglais: type

## Est dans gabarit couché (Is inside Maximal coverage envelope)
Le bâtiment s'inscrit dans une enveloppe au sol démarrant aux pignons des bâtiments sur parcelle voisine. (Rare vu seulement à Lyon). Cf PLU Lyon.

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## Disque autour d'un coin(discAroundCorner) 
Sélectionne les intersections entre les disques autour des coins de la parcelle et la parcelle. 

Type d'opérateur: Unaire

Type de sortie: Liste

Paramètres obligatoires: RAS
Paramètres optionnels (au moins un des deux premiers):
* Rayon extérieur depuis l'angle, Nombre, anglais : External radius from corner
* Rayon intérieur depuis l'angle, Nombre, anglais : Internal radius from corner
* Seulement pour les angles aigus, Booléen, anglais: Only for acute angles

## Coefficient d'emprise au sol (CES) (Lot coverage ratio)
Règle CES classique. Limite maximale de la surface empreinte des bâtiments divisée par la surface de la parcelle

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: 
* CES maximal, Nombre, anglais: 'Max LCP',
* Bonus de CES, Nombre, anglais : 'LCP Bonus'

Paramètres optionnels: RAS

## CES maximal égal à
Règle CES classique binaire, elle agit comme la précédente mais permet de calculer le CES maximum en fonction d'autres termes (cf [Aide au codage](https://github.com/buildrz/plu-lang/wiki/Aide-au-codage))

Type d'opérateur: Binaire

Type de sortie: Booléen

Paramètres obligatoires: RAS
Paramètres optionnels: RAS

## CES est inférieur à CES maximal avec bonus de X% sur Ym
Règle CES pour les parcelles en angle. Elle donne un bonus autour de l'angle sur une distance de Ym

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: 
* CES maximal, Nombre, anglais: 'lcpLimit',

Paramètres optionnels: RAS

Le bonus s'ajoute au CES maximal pour la zone partant de l'angle.

## A au moins N percées visuelles (Has at least N Visual interstices)
La parcelle a au moins N percés visuelles 

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires:
* N Nombre entier 

Paramètres optionnels: RAS

## Minimum surface espace vert (Min Vegetation cover area)
L'espace vert fait au moins X % de la superficie de la parcelle 

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: 
* X - Proportion minimale d'espace verts, Fonction, Variables: [proportionDeParcelleNonConstruite], anglais: vegetationAreaMinProportion

Paramètres optionnels: RAS

## Minimum pleine terre (Permeable soil area)
La part de l'espace de pleine terre fait X % de la superficie de la parcelle 

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: 
* X - Proportion minimale d'espace verts plantés en pleine terre, Fonction, Variables: [proportionDeParcelleNonConstruite], anglais: permeableSoilCoefficient

Paramètres optionnels: RAS

## Limite complexe d'espace verts (Complex vegetation cover area limit)
Pour le calcul d'espaces verts, il peut arriver qu'une pondération soit présente. Pour les dalles, le coefficient 1 est à appliquer aux dalles dont la profondeur est au moins la profondeur 1 et le coefficient 2 est à appliquer aux dalles dont la profondeur est au moins la profondeur 2. EV complexe limite = W%, coefficient pleine terre = X, coefficient toit végétalisé = Y, coefficient pour les façades végétalisées = Z, coefficient sur dalle = T.
Les dalles sont à classer de la plus profonde à la moins profonde.

![_Image manquante_](img/Limite%20complexe%20d'espaces%20verts.png)

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: 
* W - Proportion minimale d'espace verts, Fonction, Variables: [proportionDeParcelleNonConstruite], anglais: vegetationAreaMinProportion
* X - Coefficient à appliquer aux plantations en pleine terre, Nombre, anglais: permeableSoilCoefficient
* Y - coefficient à appliquer aux toits végétalisés, Nombre, anglais: roofVegetationCoefficient
* Z - coefficient à appliquer aux murs végétalisés, Nombre, 
* T - coefficient à appliquer aux plantations sur dalle de profondeur 1, Nombre, anglais: vegetationOnSlabCoefficient

Paramètres optionnels: 
* a - Profondeur 1, Nombre
* b - Coefficient à appliquer à la partie de terre sur la dalle de profondeur 2, Nombre entre 0 et 1,
* c - Profondeur 2, Nombre 

## Profondeur max de la parcelle (Max depth of parcel)
Renvoie la profondeur maximale de la parcelle. Si le paramètre "Au niveau de Ce Bâtiment" est VRAI alors prend en compte que les limites de la parcelle sur lesquels le batiment a une projection non nulle.

Type d'opérateur: Unaire

Type de sortie: Nombre

Paramètres obligatoires: RAS

Paramètres optionnels: 
* Au niveau de Ce Bâtiment, Booléen, anglais: atBuildingLevel

## Profondeur min de la parcelle (Min depth of parcel)
Renvoie la profondeur minimale de la parcelle. Si le paramètre "Au niveau de Ce Bâtiment" est VRAI alors prend en compte que les limites de la parcelle sur lesquels le batiment a une projection non nulle.

Type d'opérateur: Unaire

Type de sortie: Nombre

Paramètres obligatoires: RAS

Paramètres optionnels: 
* Au niveau de Ce Bâtiment, Booléen, anglais: atBuildingLevel

## Largeur max de la parcelle (Max width of parcel)
Renvoie la largeur maximale de la parcelle. Si le paramètre "Au niveau de Ce Bâtiment" est VRAI alors prend en compte que les limites de la parcelle sur lesquels le batiment a une projection non nulle.

Type d'opérateur: Unaire

Type de sortie: Nombre

Paramètres obligatoires: RAS

Paramètres optionnels: 
* Au niveau de Ce Bâtiment, Booléen, anglais: atBuildingLevel

## Largeur min de la parcelle (Min width of parcel)
Renvoie la largeur minimale de la parcelle. Si le paramètre "Au niveau de Ce Bâtiment" est VRAI alors prend en compte que les limites de la parcelle sur lesquels le batiment a une projection non nulle.

Type d'opérateur: Unaire

Type de sortie: Nombre

Paramètres obligatoires: RAS

Paramètres optionnels: 
* Au niveau de Ce Bâtiment, Booléen, anglais: atBuildingLevel

## Profondeur minimale de l'îlot perpendiculairement à la limite publique (Block's minimal depth perpendicularly to public border)
La profondeur minimale de l'îlot à partir de la limite publique. (Rare)

Type d'opérateur: Unaire

Type de sortie: Nombre

Paramètres obligatoires: RAS 

Paramètres optionnels: RAS

## Superficie
https://github.com/buildrz/plu-lang/wiki/Surface#superficie

## Contient
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#contient

## Différence
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#diff%C3%A9rence

## Distance orthogonale maximale
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#distance-orthogonale-maximale

## Distance orthogonale minimale
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#distance-orthogonale-minimale

## Distance linéaire maximale
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#distance-lin%C3%A9aire-maximale

## Distance linéaire minimale
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#distance-lin%C3%A9aire-minimale

## Intersecte
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#intersecte

## Intersection
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#intersection

## Projection
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#projection

## Union
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#union	
