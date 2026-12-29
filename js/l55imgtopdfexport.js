// UI
let display = document.getElementById('display'),
    getfileinput = document.getElementById('fileinput');

let newimg = null;

getfileinput.addEventListener('change',function(e){
    // console.log('Hell0');

    const file = e.target.files[0]; 
    console.log(file); // File {name: 'cutegirl.jpeg', lastModified: 1761709932993, lastModifiedDate: Wed Oct 29 2025 12:52:12 GMT+0900 (Japan Standard Time), webkitRelativePath: '', size: 7171, …}

    if(!file) return;

    const imageurl = URL.createObjectURL(file); // it creates a temporty object URL(eg:blob:http://... stored in m)
    console.log(imageurl); // blob:http://127.0.0.1:5500/4d637cb6-81b9-4b4c-acef-a2aac12c18e0

    // newimg = document.createElement('img'); // Method 1 
    newimg = new Image(); // Method 2 
    newimg.src = imageurl;

    // console.log(newimg);

    newimg.onload = () => {
        URL.revokeObjectURL(imageurl);
    }

    console.log(newimg);
    display.src = imageurl;

}); 


function pdfloader(){
    // 1. Check if image exists or not 
    if(!newimg){
        alert('Please select an image first.');
        return;
    }
    // console.log('PDF is working');

    // 2. Import package and instantce 
    const { jsPDF } = window.jspdf;

    // Default export is A4 paper, portrait, using millimeters for units 
    const pdfObj = new jsPDF({
        orientation: "landscape", // portrait 
        unit: 'mm'
    });


    // 3. Create canvas as image actual dimenstions 
    const canvas = document.createElement('canvas');
    canvas.width = newimg.naturalWidth; // width
    canvas.height = newimg.naturalHeight; // height 

    console.log(canvas); // <canvas width="194" height="259"></canvas>


    // 4. Draw image on canvas
    // drawing context 
    const ctx = canvas.getContext('2d');

    // ctx.drawImage(imagem,dx,dy), dx = destination x, dy = destination y
    ctx.drawImage(newimg,0,0);
    console.log(ctx); // CanvasRenderingContext2D {canvas: canvas, lang: 'inherit', font: '10px sans-serif', textAlign: 'start', textBaseline: 'alphabetic', …}


    // 5. Convert canvas to JPEG (Quality 0 to 1)
    const imgdata = canvas.toDataURL('image/jpeg',0.85); // "image/jpeg" | "image/webp" | "image/png"

    // 6. Download Img to PDF
    // pdfObj.addImage(image,X-coordinate,Y-coordinate,Width,Height)
    pdfObj.addImage(imgdata,10,10,150,180);
    pdfObj.save("newimgfile.pdf");

};   


// console.log(window.jspdf);
// console.log(window.jspdf.jsPDF);

// Method 1 
// const jspdfObj = window.jspdf.jsPDF;
// console.log(jspdfObj);

// Method 2 (Object Destructuring)
// const { jsPDF } = window.jspdf;
// console.log(jsPDF);

