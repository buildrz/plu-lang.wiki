# Description du type


# Opérateurs utilisables avec Bordure de parcelle
## Zonage de la parcelle voisine (Adjacent parcel zoning)
Le zonage de la parcelle voisine se trouvant de l'autre coté de la bordure

Type d'opérateur: Unaire

Type de sortie: Zonage

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## Derrière il y a espace public spécial (Behind there is)
Renvoie VRAI si la limite est une limite publique et si derrière elle il y a une piste cyclable, une voie piétonne ou un parc (interaction complexe avec prescriptions graphiques - ne va marcher que dans les communes où ces prescriptions vont être implémentées).

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels:
- Une voie cyclable, Booléen
- Une voie piétonne, Booléen
- Un parc, Booléen

## Largeur max de la voie, pour bordure publique (Road width)
Si la bordure est publique, renvoie la largeur de la voie. Sinon, renvoie 0.

Type d'opérateur: Unaire

Type de sortie: Nombre

Paramètres obligatoires: RAS

Paramètre optionnel:
* Prendre la largeur minimale au lieu de la largeur maximale, Booléen

## Constitue un coin 
Cet opérateur permet de discriminer les bordures publiques 

Type d'opérateur: Unaire

Type de sortie: Booléen

Paramètres obligatoires: RAS

Paramètres optionnels: RAS

## Est aligné ou en retrait minimal
https://github.com/buildrz/plu-lang/wiki/Ligne#est-align%C3%A9-ou-en-retrait-retrait-minimal

## Est aligné
https://github.com/buildrz/plu-lang/wiki/Empreinte#est-align%C3%A9

## Est en retrait minimal
https://github.com/buildrz/plu-lang/wiki/Empreinte#est-en-retrait-minimal

## Longueur alignée
https://github.com/buildrz/plu-lang/wiki/Ligne#longueur-align%C3%A9e

## Longueur maximum ininterrompue sur la limite
https://github.com/buildrz/plu-lang/wiki/Ligne#longueur-maximum-ininterrompue-sur-la-limite

## Est partiellement aligné
https://github.com/buildrz/plu-lang/wiki/Ligne#est-partiellement-align%C3%A9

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

## Longueur alignée
https://github.com/buildrz/plu-lang/wiki/Empreinte#est-align%C3%A9-is-aligned

## Projection
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#projection

## Union
https://github.com/buildrz/plu-lang/wiki/Objet-g%C3%A9om%C3%A9trique#union	

## Distance orthogonale minimale jusqu'au centre de la façade (Min orthogonal distance to edge center)
https://github.com/buildrz/plu-lang/wiki/Fa%C3%A7ade#distance-orthogonale-minimale-jusquau-centre-de-la-fa%C3%A7ade-min-orthogonal-distance-to-edge-center