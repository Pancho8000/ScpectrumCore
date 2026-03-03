const fileInput = document.getElementById('file-input');
const audio = document.getElementById('audio');
const canvas = document.getElementById('visualizer');
const ctx = canvas.getContext('2d');

let audioContext;
let analyser;
let source;
let animationId;

// Set initial canvas size
function resizeCanvas() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

fileInput.addEventListener('change', function() {
    const file = this.files[0];
    if (file) {
        const fileURL = URL.createObjectURL(file);
        audio.src = fileURL;
        audio.play();
        initializeAudioContext();
    }
});

audio.addEventListener('play', () => {
    if (audioContext && audioContext.state === 'suspended') {
        audioContext.resume();
    }
});

function initializeAudioContext() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
        analyser = audioContext.createAnalyser();
        analyser.fftSize = 256; // Controls resolution (number of bars = fftSize / 2)

        source = audioContext.createMediaElementSource(audio);
        source.connect(analyser);
        analyser.connect(audioContext.destination);

        draw();
    }
}

function draw() {
    animationId = requestAnimationFrame(draw);

    const bufferLength = analyser.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    analyser.getByteFrequencyData(dataArray);

    // Fondo semitransparente para efecto "trail" suave
    ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const barWidth = (canvas.width / bufferLength) * 2.5;
    let barHeight;
    let x = 0;

    // Crear gradiente vibrante
    const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
    gradient.addColorStop(0, '#ff00cc');
    gradient.addColorStop(0.5, '#3333ff');
    gradient.addColorStop(1, '#00f260');

    // Mejor enfoque para simetría:
    // Iterar la mitad del buffer y dibujar en ambos lados
    
    // Configurar shadow global una vez
    ctx.shadowBlur = 15;
    ctx.shadowColor = "rgba(255, 0, 204, 0.5)";
    ctx.fillStyle = gradient;

    const items = bufferLength > 80 ? 80 : bufferLength; // Limitar barras para estética y rendimiento
    // Ancho dinámico para llenar el canvas
    const width = (canvas.width / 2) / items;
    
    for (let i = 0; i < items; i++) {
        barHeight = dataArray[i];
        
        // Escalar altura con un factor
        const h = Math.max(4, (barHeight / 255) * canvas.height * 0.7); // Mínimo 4px para que siempre se vea algo
        
        // Lado derecho
        ctx.fillRect(canvas.width/2 + i * width, canvas.height/2 - h/2, width - 2, h);
        
        // Lado izquierdo
        ctx.fillRect(canvas.width/2 - (i + 1) * width, canvas.height/2 - h/2, width - 2, h);
    }
    
    // Limpiar shadow para el siguiente frame (especialmente el fondo)
    ctx.shadowBlur = 0;
}
