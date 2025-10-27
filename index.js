const form = document.getElementById('head');
const seedColor = document.querySelector('.seed-color');
const colorScheme = document.querySelector('.color-scheme');
const container = document.querySelector('.container');

async function copyItem(event) {
    const {textContent} = event.target;
    console.log(textContent)
    await navigator.clipboard.writeText(textContent)
    .then(() => {
        alert('Copied!')
    })
    .catch(err => {
        console.log('failed to copy due to :' +err);
    })
}

function createGrids(arr) {
    arr.forEach(item => {
        const wholeDiv = document.createElement('div');
        wholeDiv.classList.add('wholeDivStyle');
        const newDiv = document.createElement('div');
        newDiv.style.backgroundColor = item;
        newDiv.classList.add('newDivStyle');
        wholeDiv.appendChild(newDiv)
        const para = document.createElement('p')
        para.addEventListener('click', (e) => copyItem(e))
        wholeDiv.appendChild(para);
        para.textContent = item;
        container.appendChild(wholeDiv)
    })
}

function resetPage() {
    container.innerHTML = ""
}

function handleSubmit(event) {
    event.preventDefault();
    resetPage();
    const formData = new FormData(form);

    const seedColorValue = seedColor.value;
    const seedColorWithoutHash = seedColorValue.replace('#', '');
    const colorSchemeValue = colorScheme.value;
    
    fetch(`https://www.thecolorapi.com/scheme?hex=${seedColorWithoutHash}&format=json&mode=${colorSchemeValue}&count=5`,{
    method : "GET"
    }
)
.then(response => response.json())
.then(data => {
    const returnedColors = data.colors;
     let hexValues = returnedColors.map(returnedColor => {
        return returnedColor.hex.value;
    })
   
    createGrids(hexValues);
    seedColor.value = "";
    colorScheme.value = "monochrome";
})

}

form.addEventListener('submit', (e) => handleSubmit(e))
