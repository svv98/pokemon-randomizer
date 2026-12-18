 const selectTypeEvents = (function(){
    
    const selectTypeModal = document.querySelector('#selectTypeModal');
    return {selectTypeModal}
})();
//selectTypeEvents.selectTypeModal.showModal();
const selectTypeButton = document.querySelector(".selectTypeButton");
 selectTypeButton.addEventListener('click',()=>{
        selectTypeEvents.selectTypeModal.showModal();
});

const url = 'https://pokeapi.co/api/v2/pokemon/1/';
const options = {method: 'GET'};


async function fetchData() {
  const response = await fetch(`https://pokeapi.co/api/v2/type/1/`);
  response.json().then(function(response) {
    selectedType = new TypeData(response);
    console.log(selectedType);
  });
}
function TypeData(rawData){
    this.typeName = rawData.name,
    this.typePokemon = rawData.pokemon
};
fetchData();