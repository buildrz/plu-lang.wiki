/* Ternary operator category definition */

const ternaryOperator = {
  name: 'ternaryOperator',
  labelFr: 'opérateur ternaire',
  items: [
    {
      name: 'ifOperator',
      labelFr: 'SI',
      labelEn: 'IF',
      category: 'ternaryOperator',
      inputTypes1: ['boolean'],
      inputTypes2: ['boolean'],
      inputTypes3: ['boolean'],
      outputType: 'boolean',
      inputCanBeList1: false,
      inputCanBeList2: false,
      inputCanBeList3: false,
      outputIsList: false,
      obligatoryParameters: [],
      nonObligatoryParameters: [],
      indents: true,
      operand2LabelFr: 'Alors:',
      operand3LabelFr: 'Sinon:',
    },
  ],
};

export default ternaryOperator;
