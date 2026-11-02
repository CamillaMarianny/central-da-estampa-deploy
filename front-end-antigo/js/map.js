// API LEAFLET E OPENSTREETMAP PARA MAPA INTERATIVO
// Coordenadas de latitude e longitude da Central da Estampa
const latitude = -15.8669959;
const longitude = -47.9630708;
const nivelDeZoom = 15;

// Inicializa o mapa e define a visão inicial
const mapa = L.map('mapa-root').setView([latitude, longitude], nivelDeZoom);

// Adiciona a camada de imagens (tiles) do OpenStreetMap
// É obrigatório incluir a atribuição (attribution) por ser open-source
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

// Adiciona um marcador no mapa nas mesmas coordenadas
const marcador = L.marker([latitude, longitude]).addTo(mapa);

// Adiciona um balão de texto (popup) ao marcador
marcador.bindPopup("<b>Central da Estampa</b><br>Distrito Federal, Brasil.").openPopup();