let filters = {
    brightness: { min: 0, max: 200, default: 100, unit: '%' },
    saturation: { min: 0, max: 200, default: 100, unit: '%' },
    inversion: { min: 0, max: 100, default: 0, unit: '%' },
    grayscale: { min: 0, max: 100, default: 0, unit: '%' },
    contrast: { min: 0, max: 200, default: 100, unit: '%' },
    sepia: { min: 0, max: 100, default: 0, unit: '%' },
    opacity: { min: 0, max: 100, default: 100, unit: '%' },
    hueRotate: { min: 0, max: 360, default: 0, unit: 'deg' },
    // exposure: { min: 0, max: 200, default: 100, unit: '%' },
    blur: { min: 0, max: 100, default: 0, unit: 'px' }
}

const filtersContainer = document.querySelector(".filters");
const imageCanvas = document.getElementById("image-canvas");
const imgInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
let file = null;
let image = null;
const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-btn");

function createFilterElement(name , unit="%" , value , min , max) {

    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.id = name;
    input.min = min;
    input.max = max;
    input.value = value;

    const p = document.createElement("p");
    p.textContent = name.charAt(0).toUpperCase() + name.slice(1);

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input" , (event) => {
        filters[name].value = Number(input.value);
        applyFilters();
    })

    return div;

}

function createFilters() {
    
    Object.keys(filters).forEach(filterName => {
        const filter = filters[filterName];
        filter.value = filter.default;
        const filterElement = createFilterElement(filterName, filter.unit, filter.default, filter.min, filter.max);
        filtersContainer.appendChild(filterElement);
    });

}
createFilters();

imgInput.addEventListener("change" , (event) => {

    const file = event.target.files[0];
    const imagePlaceholder = document.querySelector(".placeholder");
    imageCanvas.style.display = "block";
    imagePlaceholder.style.display = "none";

    const img = new Image()
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img , 0 , 0);
    }
});

function applyFilters() {
    if (!image) return;

    canvasCtx.clearRect(0 , 0 , imageCanvas.width, imageCanvas.height);

    canvasCtx.filter = `
    brightness(${filters.brightness.value}${filters.brightness.unit}) 
    saturate(${filters.saturation.value}${filters.saturation.unit})
    invert(${filters.inversion.value}${filters.inversion.unit})
    grayscale(${filters.grayscale.value}${filters.grayscale.unit})
    contrast(${filters.contrast.value}${filters.contrast.unit})
    sepia(${filters.sepia.value}${filters.sepia.unit})
    opacity(${filters.opacity.value}${filters.opacity.unit})
    hue-rotate(${filters.hueRotate.value}${filters.hueRotate.unit})
    blur(${filters.blur.value}${filters.blur.unit})`.trim();

    canvasCtx.drawImage(image , 0 , 0);
}

resetButton.addEventListener("click" , () => {
    filters = {
    brightness: { min: 0, max: 200, default: 100, unit: '%' },
    saturation: { min: 0, max: 200, default: 100, unit: '%' },
    inversion: { min: 0, max: 100, default: 0, unit: '%' },
    grayscale: { min: 0, max: 100, default: 0, unit: '%' },
    contrast: { min: 0, max: 200, default: 100, unit: '%' },
    sepia: { min: 0, max: 100, default: 0, unit: '%' },
    opacity: { min: 0, max: 100, default: 100, unit: '%' },
    hueRotate: { min: 0, max: 360, default: 0, unit: 'deg' },
    // exposure: { min: 0, max: 200, default: 100, unit: '%' },
    blur: { min: 0, max: 100, default: 0, unit: 'px' }
    };
    
    filtersContainer.innerHTML = "";
    createFilters();
    applyFilters();

})