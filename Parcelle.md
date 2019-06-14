# Description du type

# Objets du type Parcelle
### Cette parcelle (This parcel)
La parcelle courante

# Opérateurs utilisables avec Parcelle

## Zonage (zoning)
Renvoie le zonage de cette parcelle.

## Est en angle (isAngle)
Renvoie VRAI si la parcelle est à l'angle de deux voies. (Renvoie FAUX pour les parcelles qui sont juste traversantes, mais pas en angle).

## Est traversante (goesThrough)
Renvoie VRAI si la parcelle est traversante, c'est-à-dire qu'elle a au moins deux limites publiques non consécutives.

## Bordure par type (parcelBorderByType)
Renvoie la liste des bordures de la parcelle selon les paramètres cochés par l'utilisateur (publique, latérale, arrière)

## Prescriptions graphiques linéaires (linearGraphicRequirements)
Renvoie la liste des lignes issues des prescriptions graphiques linéaires à proximité de cette parcelle et dont le libellé et/ou le type correspond à celui précisé en paramètre.

## Prescriptions graphiques surfaciques (surfaceGraphicRequirements)
Renvoie la liste des surfaces issues des prescriptions graphiques surfaciques à proximité de cette parcelle et dont le label et/ou le type correspond à celui précisé en paramètre.

## Prescriptions graphiques ponctuelles (pointGraphicRequirements)
Renvoie la liste des points issus des prescriptions graphiques ponctuelles à proximité de cette parcelle et dont le label et/ou le type correspond à celui précisé en paramètre.

## Bandes de constructibilité en m² (constructibilityBandsInM2)
Permet de définir une bande de constructibilité définie par des tranches de m², et non des distances depuis la limite publique comme généralement.

## Bandes de constructibilité (constructibilityBands)
La bande de constructibilité définie par sa profondeur min et max à partir de la limite publique.

Cet opérateur peut être appliqué à différents objets : 

* _Cette parcelle_ : dans ce cas la bande de constructibilité sera définie à partir des bordures publiques de la parcelle.
* une bordure ou liste de bordures : dans ce cas la bande de constructibilité sera définie à partir des bordures considérées. Appliquer _Bandes de constructibilité_ à la liste des limites publiques revient au même que de l'appliquer à _Cette parcelle_ (donc autant l'appliquer à _Cette parcelle_, ce qui est le plus rapide).

## Bandes de constructibilité definie par document graphique (constructibilityBandsGraphicDoc)
Permet de créer une bande de constructibilité à partir d'une prescription surfacique, et ainsi d'utiliser dans opérateurs qui ne sont pas utilisables avec des prescriptions graphiques, comme _CES est inférieur à CES maximal_ ou _Minimum surface espaces verts_.

## Disque autour d'un coin (discAroundCorner) 
Permet de créer un disque autour d'un coin, ou un carré si le paramètre associé est coché.

Ne saisir qu'un rayon extérieur crée un disque, saisir également un rayon intérieur crée un donut.

## CES est inférieur à CES maximal (lcpLessThan)
Permet de limiter le Coefficient d'Emprise Surfacique d'une parcelle ou d'une partie de parcelle telle qu'une bande de constructibilité.

## CES maximal égal à (maxCESBinary)
Permet également de limiter le Coefficient d'Emprise Surfacique d'une parcelle ou d'une partie de parcelle, mais via une expression et non simplement une valeur numérique.

## CES maximal avec empreinte calculée au premier étage si le RdC est (maxCESBinaryLevel1InsteadOfFootprint)
Permet de limiter le CES des niveaux **au-dessus du RDC**, si celui-ci inclut des destinations telles que : commerce, bureaux etc.

En cas de bonus de CES au RDC uniquement en cas de commerce en RDC par exemple : 

* Le CES des niveaux à partir du 1er étage inclus doit être limité en utilisant _CES maximal avec empreinte calculée au premier étage si le RdC est_
* Le CES du RDC doit être limité en utilisant par exemple _CES est inférieur à CES maximal_

## Minimum surface espaces verts (vegetationCoverAreaLimit)
Les espaces verts font au moins X % de la superficie de la parcelle 

## Minimum pleine terre (permeableSoilAreaLimit)
Les espaces de pleine terre font au moins X % de la superficie de la parcelle 

## Limite complexe espaces verts (complexVegetationCoverAreaLimit)
Permet de définir la proportion minimale d'espaces verts à respecter, en prenant en compte des pondérations appliquées aux différentes surfaces d'espaces verts.

⚠️ le paramètre _coefficient à appliquer aux plantations en pleine terre_ sert bien à saisir un **coefficient** (généralement : 1) et non une proportion minimale de pleine terre. Pour définir la **proportion** d'espaces de pleine terre, il faut en plus utiliser l'opérateur _Minimum pleine terre_.

## Profondeur max de la parcelle (depthOfParcel)
Renvoie la profondeur maximale de la parcelle.

## Largeur de la parcelle (maxWidthOfParcel)
Renvoie la largeur maximale de la parcelle.

## Profondeur minimale de l'îlot perpendiculairement à la bordure publique (minDepthOfBlock)
La profondeur minimale de l'îlot à partir de la limite publique. (Rare)
