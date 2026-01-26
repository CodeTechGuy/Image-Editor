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
const presetsContainer = document.querySelector(".presets");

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

        if (filter.value === undefined) {
            filter.value = filter.default;
        }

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

downloadButton.addEventListener("click" , () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
});



const presets = {

  // 1️⃣ Original / Reset
  normal: {
    brightness: 100,
    saturation: 100,
    inversion: 0,
    grayscale: 0,
    contrast: 100,
    sepia: 0,
    opacity: 100,
    hueRotate: 0,
    blur: 0
  },

  // 2️⃣ Warm / Sunny
  warm: {
    brightness: 110,
    saturation: 130,
    inversion: 0,
    grayscale: 0,
    contrast: 110,
    sepia: 20,
    opacity: 100,
    hueRotate: 10,
    blur: 0
  },

  // 3️⃣ Cool / Blue
  cool: {
    brightness: 95,
    saturation: 90,
    inversion: 0,
    grayscale: 0,
    contrast: 105,
    sepia: 0,
    opacity: 100,
    hueRotate: 200,
    blur: 0
  },

  // 4️⃣ Black & White
  blackWhite: {
    brightness: 105,
    saturation: 0,
    inversion: 0,
    grayscale: 100,
    contrast: 120,
    sepia: 0,
    opacity: 100,
    hueRotate: 0,
    blur: 0
  },

  // 5️⃣ Vintage / Retro
  vintage: {
    brightness: 105,
    saturation: 80,
    inversion: 0,
    grayscale: 10,
    contrast: 90,
    sepia: 40,
    opacity: 95,
    hueRotate: 20,
    blur: 1
  },

  // 6️⃣ Dramatic / HDR
  dramatic: {
    brightness: 105,
    saturation: 140,
    inversion: 0,
    grayscale: 0,
    contrast: 150,
    sepia: 0,
    opacity: 100,
    hueRotate: 0,
    blur: 0
  },

  // 7️⃣ Fade / Soft
  fade: {
    brightness: 110,
    saturation: 85,
    inversion: 0,
    grayscale: 5,
    contrast: 80,
    sepia: 10,
    opacity: 95,
    hueRotate: 0,
    blur: 1
  },

  // 8️⃣ Negative
  negative: {
    brightness: 100,
    saturation: 100,
    inversion: 100,
    grayscale: 0,
    contrast: 100,
    sepia: 0,
    opacity: 100,
    hueRotate: 0,
    blur: 0
  },

  // 9️⃣ Sepia Classic
  sepiaClassic: {
    brightness: 105,
    saturation: 90,
    inversion: 0,
    grayscale: 0,
    contrast: 95,
    sepia: 80,
    opacity: 100,
    hueRotate: 0,
    blur: 0
  },

  // 🔟 Soft Glow
  softGlow: {
    brightness: 115,
    saturation: 120,
    inversion: 0,
    grayscale: 0,
    contrast: 85,
    sepia: 5,
    opacity: 100,
    hueRotate: 0,
    blur: 2
  }

};


Object.keys(presets).forEach(presetName => {
    const presetButton = document.createElement("button");
    presetButton.classList.add("btn");
    presetButton.innerText = presetName;
    presetsContainer.appendChild(presetButton);

    presetButton.addEventListener('click' , () => {

        const preset = presets[presetName];
        
        Object.keys(preset).forEach(filterName => {
            filters[filterName].value = preset[filterName];

            const slider = document.getElementById(filterName);
            if (slider) {
                slider.value = preset[filterName];
            }

        });
        // filtersContainer.innerHTML = "";
        // createFilters();
        applyFilters();
    });
})