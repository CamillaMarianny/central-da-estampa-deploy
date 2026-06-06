/*================ BANCO DE DADOS ================*/

window.dadosProdutos = [
    {
        categoria: "Azulejo de Mesa", total: 15, pedidos: 45,
        bar2020: 55, bar2021: 85, bar2022: 38,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Z" /></svg>
    },
    {
        categoria: "Bloco de Notas", total: 8, pedidos: 12,
        bar2020: 85, bar2021: 10, bar2022: 48,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-920h320l240 240v520q0 33-23.5 56.5T720-80H240Zm280-560v-200H240v640h480v-440H520Z" /></svg>
    },
    {
        categoria: "Bolsa Mochila", total: 5, pedidos: 8,
        bar2020: 50, bar2021: 49, bar2022: 46,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-80q-33 0-56.5-23.5T200-160v-367q-31-15-45.5-44.5T140-640q0-50 35-85t85-35h440q50 0 85 35t35 85q0 39-14.5 68.5T760-527v367q0 33-23.5 56.5T680-80H280Zm0-80h400v-280H280v280Zm200-360q25 0 42.5-17.5T540-580q0-25-17.5-42.5T480-640q-25 0-42.5 17.5T420-580q0 25 17.5 42.5T480-520Z" /></svg>
    },
    {
        categoria: "Caneca", total: 25, pedidos: 120,
        bar2020: 66, bar2021: 63, bar2022: 94,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M200-120q-33 0-56.5-23.5T120-200v-440q0-33 23.5-56.5T200-720h400v320q66 0 113 47t47 113q0 66-47 113t-113 47H200Zm0-80h400v-80h120q33 0 56.5-23.5T800-360q0-33-23.5-56.5T720-440H600v-200H200v440Z" /></svg>
    },
    {
        categoria: "Camisas", total: 50, pedidos: 200,
        bar2020: 38, bar2021: 11, bar2022: 65,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-800q-27 0-47-11.5T200-844L44-688l56 94 100-60v474q0 33 23.5 56.5T280-100h400q33 0 56.5-23.5T760-180v-474l100 60 56-94L760-844q-13 20-33 31.5t-47 11.5H580q0 42-29 71t-71 29q-42 0-71-29t-29-71H280Z" /></svg>
    },
    {
        categoria: "Ecobag", total: 10, pedidos: 65,
        bar2020: 64, bar2021: 48, bar2022: 70,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-80q-33 0-56.5-23.5T200-160v-480q0-33 23.5-56.5T280-760h80q0-83 58.5-141.5T500-960q83 0 141.5 58.5T700-760h80q33 0 56.5 23.5T860-640v480q0 33-23.5 56.5T780-80H280Zm0-80h500v-480H280v480Zm160-560h120q0-41-29-70.5T500-880q-42 0-71 29.5T440-720Z" /></svg>
    },
    {
        categoria: "Placa de Mesa", total: 3, pedidos: 8,
        bar2020: 27, bar2021: 82, bar2022: 82,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M120-120v-80h720v80H120Zm80-160v-400h560v400H200Z" /></svg>
    }
];

window.listaProdutos = [
    { id: "#001", nome: "Azulejo de Mesa", img: "img/produto_azulejo_de_mesa_01.png", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Azulejo de Mesa" },
    { id: "#002", nome: "Bloco de Notas", img: "img/produto_bloco_de_notas_ilustrativa_01.png", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Bloco de Notas" },
    { id: "#003", nome: "Bolsa Mochila", img: "img/produto_bolsa_mochila_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Bolsa Mochila" },
    { id: "#004", nome: "Camisa Gola Padre", img: "img/produto_camisa_gola_padre_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Camisas" },
    { id: "#005", nome: "Camisa Gola Polo", img: "img/produto_camisa_gola_polo_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Preto", categoria: "Camisas" },
    { id: "#006", nome: "Camisa Manga Curta", img: "img/produto_camisa_manga_curta_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Preto", categoria: "Camisas" },
    { id: "#007", nome: "Camisa Manga Longa", img: "img/produto_camisa_manga_longa_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Preto", categoria: "Camisas" },
    { id: "#008", nome: "Caneca Branca", img: "img/produto_caneca_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Caneca" },
    { id: "#009", nome: "Ecobag", img: "img/produto_ecobag_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Bege", categoria: "Ecobag" },
    { id: "#010", nome: "Placa de Mesa MDF", img: "img/produto_placa_de_mesa_mdf_ilustrativa_01.jpg", desc: "Lorem ipsum", tamanho: "15x15", cor: "Branco", categoria: "Placa de Mesa" }
];
