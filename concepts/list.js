/* List category definition */

const list = {
  name: 'list',
  labelFr: 'liste',
  items: [
    {
      name: 'buildings',
      labelFr: 'Bâtiments',
      labelEn: 'Buildings',
      retro: 'les bâtiments sur cette parcelle',
      category: 'list',
      type: 'building',
    },
    {
      name: 'otherBuildings',
      labelFr: 'Autres bâtiments',
      labelEn: 'Other buildings',
      retro: 'les autres bâtiments sur cette parcelle',
      category: 'list',
      type: 'building',
    },
    {
      name: 'existingBuildings',
      labelFr: 'Bâtiments existants',
      labelEn: 'Existing buildings',
      retro: 'les bâtiments préexistants restants sur cette parcelle',
      category: 'list',
      type: 'building',
    },
    {
      name: 'preExistingBuildings',
      labelFr: 'Bâtiments préexistants',
      labelEn: 'Pre-existing buildings',
      retro: 'les bâtiments préexistants sur cette parcelle',
      category: 'list',
      type: 'building',
    },
    {
      name: 'newBuildings',
      labelFr: 'Bâtiments nouveaux',
      labelEn: 'New buildings',
      retro: 'les bâtiments nouveaux sur cette parcelle',
      category: 'list',
      type: 'building',
    },
    {
      name: 'neighboringBuildings',
      labelFr: 'Bâtiments sur parcelle voisine',
      labelEn: 'Buildings on neighboring parcel',
      retro: 'les bâtiments sur les parcelles voisines',
      category: 'list',
      type: 'neighboringBuilding',
    },
    {
      name: 'contiguousNeighboringBuildings',
      labelFr: 'Bâtiments contigus sur parcelle voisine',
      labelEn: 'Contiguous buildings on neighboring parcel',
      retro: 'les bâtiments contigus sur les parcelles voisines',
      category: 'list',
      type: 'neighboringBuilding',
    },
    // not necessarily contiguous and only 1 per parcel, maximum 2 buildings
    {
      name: 'closestNeighboringBuildingsParcelsOnSameRoad',
      labelFr: 'Bâtiments voisins les plus proches donnant sur la même rue',
      labelEn: 'closest buildings on neighboring parcel on same road',
      retro: 'les bâtiments de parcelles voisines donnant sur la même rue',
      category: 'list',
      type: 'neighboringBuilding',
    },
    // contiguous and only 1 per parcel, maximum 2 buildings
    {
      name: 'contiguousNeighboringBuildingsParcelsOnSameRoad',
      labelFr: 'Bâtiments voisins contigus donnant sur la même rue',
      labelEn: 'contiguous buildings on neighboring parcel on same road',
      retro:
        'les bâtiments contigus de parcelles voisines donnant sur la même rue',
      category: 'list',
      type: 'neighboringBuilding',
    },
    {
      name: 'buildingsFootprint',
      labelFr: 'Empreintes des bâtiments',
      retro: 'empreintes des bâtiments',
      labelEn: 'Footprint of buildings',
      category: 'list',
      type: 'footprint',
    },
    // deprecated, if used it can be replaced by parcel.allBorders.roadAxis and  parcel.allPublicBorders.oppositePublicBorder
    {
      name: 'roadAxis',
      labelFr: 'Axes des voies',
      labelEn: 'Road axis',
      retro: 'les axes des voies bordant la parcelle (DANGER: NON IMPLEMENTé)',
      category: 'list',
      type: 'line',
      deprecated: true,
    },

    // Never seen
    // {
    //     name: 'lotBorder',
    //     labelFr: 'Limite de lot',
    //     labelEn: 'Lot border',
    //     category: 'list',
    //     type: 'border',
    // },
  ],
};

export default list;
