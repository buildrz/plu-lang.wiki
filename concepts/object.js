/* Object category definition */

const object = {
  name: 'object',
  labelFr: 'objet',
  items: [
    {
      name: 'element',
      labelFr: 'Element',
      retro: 'element',
      labelEn: 'Element',
      category: 'object',
      type: 'non-defined',
    },
    {
      name: 'border',
      labelFr: 'Bordure',
      retro: 'La bordure',
      labelEn: 'This border',
      category: 'object',
      type: 'border',
    },
    {
      name: 'thisBuilding',
      labelFr: 'Ce bâtiment',
      retro: 'ce bâtiment',
      labelEn: 'This building',
      category: 'object',
      type: 'building',
    },
    {
      name: 'thisParcel',
      labelFr: 'Cette parcelle',
      retro: 'cette parcelle',
      labelEn: 'This parcel',
      category: 'object',
      type: 'parcel',
    },
    {
      name: 'number',
      labelFr: 'Nombre',
      labelEn: 'Number',
      category: 'object',
      type: 'number',
      value: null, // typed by the user
    },
    {
      name: 'oppositePublicBorder',
      labelFr: 'Alignement opposé',
      labelEn: 'Opposite public border',
      retro: 'les alignements opposés',
      category: 'object',
      type: 'line',
      deprecated: true,
    },
    // {
    //     name: 'totalFootprint',
    //     labelFr: 'Emprise au sol',
    //     labelEn: 'Total footprint',
    //     category: 'object',
    //     type: 'number',
    // },
    {
      name: 'allOK',
      labelFr: 'R.A.S.',
      retro: 'R.A.S.',
      labelEn: 'All OK',
      category: 'object',
      type: 'boolean',
      value: true,
    },
    {
      name: 'aMessage',
      labelFr: 'Message',
      labelEn: 'Message',
      category: 'object',
      type: 'message',
    },
    {
      name: 'aZoneToBe',
      labelFr: 'Zonage',
      retro: ' ',
      labelEn: 'Zoning',
      category: 'object',
      type: 'zoneToBe',
    },
  ],
};

export default object;
