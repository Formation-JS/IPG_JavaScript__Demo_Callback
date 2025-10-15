'use strict';

/**
 * Fonction pour filter une collection
 * @param {object[]} tbElem 
 * @param {(elem: object) => boolean} callback
 * @returns {object[]}
 */
function demoFilter(tbElem, callback) {
  //! Test de garde
  if (!tbElem || !Array.isArray(tbElem)) {
    throw new Error('tbElem doit être un tableau');
  }
  if (!callback || typeof (callback) !== 'function') {
    throw new Error('callback doit être une fonction');
  }

  //! Traitement
  const result = [];

  for(const elem of tbElem) {
    //! Utilisation du callback
    if(callback(elem)) {
      result.push(elem);
    }
  }

  //! Retour du resultat
  return result;
}


const people = [
  {
    firstname: 'Della',
    lastname: 'Duck'
  },
  {
    firstname: 'Zaza',
    lastname: 'Vanderquack'
  },
  {
    firstname: 'Donald',
    lastname: 'Duck'
  },
];
console.log('people', people);


const ducks = demoFilter(people, (person) => person.lastname === "Duck");
console.log('ducks', ducks);

const example = demoFilter(people, function(person) {
  return person.firstname.length <= 5;
})
console.log('example', example);

