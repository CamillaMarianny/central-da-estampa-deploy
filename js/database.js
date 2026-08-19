/*================ SIMULAÇÃO DE BANCO DE DADOS ================*/
// Array de objetos representando os dados dos produtos para a tabela de produtos
// Window é usado para tornar os dados acessíveis globalmente, ou seja, qualuqer aruivo js pode acessa-lo sem o uso de import.
window.dadosProdutos = [
    {
        categoria: "Azulejo de Mesa",
        total: 15,
        pedidos: 45,
        // dados para o gráfico de barras
        bar2020: 55,
        bar2021: 85,
        bar2022: 38,
        icone: <svg className="table-icon" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M23.3581 25H3.23194C2.3505 25 1.59148 24.6817 0.95489 24.0451C0.318297 23.4085 0 22.6495 0 21.7681V1.64191C0 0.931868 0.330539 0.435815 0.991617 0.153755C1.65269 -0.127326 2.22808 -0.0230219 2.71776 0.466665L6.02315 3.77205L4.03992 5.75529L5.06826 6.78363L7.0515 4.8004L10.8711 8.61996L8.88783 10.6032L9.91617 11.6315L11.8994 9.6483L15.719 13.4679L13.7357 15.4511L14.7641 16.4794L16.7473 14.4962L20.5669 18.3158L18.5836 20.299L19.612 21.3273L21.5952 19.3441L24.5333 22.2822C25.023 22.7719 25.1273 23.3473 24.8462 24.0084C24.5642 24.6695 24.0681 25 23.3581 25ZM4.40719 8.3996V20.5928H16.6004L4.40719 8.3996Z" fill="currentColor" />
        </svg>
    },
    {
        categoria: "Bloco de Notas", total: 8, pedidos: 12,
        bar2020: 85, bar2021: 10, bar2022: 48,
        icone: <svg className="table-icon" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.26031 22.5014V8.7277C6.26031 8.04058 6.51017 7.45757 7.00989 6.97866C7.50962 6.49976 8.10304 6.26031 8.79017 6.26031H22.5014C23.1885 6.26031 23.7767 6.50496 24.266 6.99428C24.7553 7.48359 25 8.07181 25 8.75893V18.7534L18.7534 25H8.75893C8.07181 25 7.48359 24.7553 6.99428 24.266C6.50496 23.7767 6.26031 23.1885 6.26031 22.5014ZM0.0449753 5.32332C-0.079956 4.6362 0.0553862 4.01675 0.451002 3.46497C0.846618 2.91319 1.38799 2.57483 2.07511 2.4499L15.6302 0.0449753C16.3173 -0.079956 16.9367 0.0553862 17.4885 0.451002C18.0403 0.846618 18.3786 1.38799 18.5036 2.07511L18.8159 3.76168H8.75893C7.38469 3.76168 6.20825 4.251 5.22962 5.22962C4.251 6.20825 3.76168 7.38469 3.76168 8.75893V20.6899C3.42853 20.5025 3.14223 20.2526 2.90278 19.9403C2.66333 19.628 2.51237 19.274 2.4499 18.8784L0.0449753 5.32332ZM22.5014 17.5041H18.7534C18.3995 17.5041 18.1028 17.6238 17.8633 17.8633C17.6238 18.1028 17.5041 18.3995 17.5041 18.7534V22.5014L22.5014 17.5041Z" fill="currentColor" />
        </svg>
    },
    {
        categoria: "Bolsa Mochila", total: 5, pedidos: 8,
        bar2020: 50, bar2021: 49, bar2022: 46,
        icone: <svg className="table-icon" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M25 7.5V22.5C25 23.875 23.5938 25 21.875 25H3.125C1.40625 25 0 23.875 0 22.5V7.5C0 5.175 2 3.2375 4.6875 2.675V0H9.375V2.5H15.625V0H20.3125V2.675C23 3.2375 25 5.175 25 7.5ZM3.125 12.5V15H18.75V17.5H21.875V12.5H3.125Z" fill="currentColor" />
        </svg>
    },
    {
        categoria: "Caneca", total: 25, pedidos: 120,
        bar2020: 66, bar2021: 0, bar2022: 94,
        icone: <svg className="table-icon" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M20.1389 0H2.77778C1.25 0 0 1.25 0 2.77778V10.7083C0 16.0278 4.09722 20.6806 9.41667 20.8333C14.9167 21 19.4444 16.5833 19.4444 11.1111V9.72222H20.1389C22.8194 9.72222 25 7.54167 25 4.86111C25 2.18056 22.8194 0 20.1389 0ZM16.6667 2.77778V6.94444H2.77778V2.77778H16.6667ZM20.1389 6.94444H19.4444V2.77778H20.1389C21.2917 2.77778 22.2222 3.70833 22.2222 4.86111C22.2222 6.01389 21.2917 6.94444 20.1389 6.94444ZM0 22.2222H22.2222V25H0V22.2222Z" fill="currentColor" />
        </svg>
    },
    {
        categoria: "Camisas", total: 50, pedidos: 200,
        bar2020: 38, bar2021: 11, bar2022: 65,
        icone: <svg className="table-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 -960 960 960" fill="currentColor"><path d="M280-800q-27 0-47-11.5T200-844L44-688l56 94 100-60v474q0 33 23.5 56.5T280-100h400q33 0 56.5-23.5T760-180v-474l100 60 56-94L760-844q-13 20-33 31.5t-47 11.5H580q0 42-29 71t-71 29q-42 0-71-29t-29-71H280Z" /></svg>
    },
    {
        categoria: "Ecobag", total: 10, pedidos: 65,
        bar2020: 64, bar2021: 48, bar2022: 70,
        icone: <svg className="table-icon" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M18.4205 9.19389L13.4432 0.553214C13.2273 0.184405 12.8636 0 12.5 0C12.1364 0 11.7727 0.184405 11.5568 0.566386L6.57955 9.19389H1.13636C0.511364 9.19389 0 9.78662 0 10.5111C0 10.6296 0.0113636 10.7482 0.0454545 10.8667L2.93182 23.0769C3.19318 24.1834 4.06818 25 5.11364 25H19.8864C20.9318 25 21.8068 24.1834 22.0795 23.0769L24.9659 10.8667L25 10.5111C25 9.78662 24.4886 9.19389 23.8636 9.19389H18.4205ZM9.09091 9.19389L12.5 3.39831L15.9091 9.19389H9.09091ZM12.5 19.7313C11.25 19.7313 10.2273 18.5458 10.2273 17.0969C10.2273 15.6481 11.25 14.4626 12.5 14.4626C13.75 14.4626 14.7727 15.6481 14.7727 17.0969C14.7727 18.5458 13.75 19.7313 12.5 19.7313Z" fill="currentColor" />
        </svg>
    },
    {
        categoria: "Placa de Mesa", total: 3, pedidos: 8,
        bar2020: 27, bar2021: 82, bar2022: 82,
        icone: <svg className="table-icon" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.5 6.25H16.25V2.5C16.25 1.125 15.125 0 13.75 0H11.25C9.875 0 8.75 1.125 8.75 2.5V6.25H2.5C1.125 6.25 0 7.375 0 8.75V22.5C0 23.875 1.125 25 2.5 25H22.5C23.875 25 25 23.875 25 22.5V8.75C25 7.375 23.875 6.25 22.5 6.25ZM8.75 12.5C9.7875 12.5 10.625 13.3375 10.625 14.375C10.625 15.4125 9.7875 16.25 8.75 16.25C7.7125 16.25 6.875 15.4125 6.875 14.375C6.875 13.3375 7.7125 12.5 8.75 12.5ZM12.5 20H5V19.0625C5 17.8125 7.5 17.1875 8.75 17.1875C10 17.1875 12.5 17.8125 12.5 19.0625V20ZM13.75 8.75H11.25V2.5H13.75V8.75ZM20 18.125H15V16.25H20V18.125ZM20 14.375H15V12.5H20V14.375Z" fill="currentColor" />
        </svg>
    }
];

// Array de objetos representando os dados dos produtos para a página de produtos
window.listaProdutos = [
    {
        id: "#001",
        nome: "Azulejo de Mesa",
        img: "img/produto_azulejo_de_mesa_01.png",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Branco",
        categoria: "Azulejo de Mesa"
    },
    {
        id: "#002",
        nome: "Bloco de Notas",
        img: "img/produto_bloco_de_notas_ilustrativa_01.png",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Branco",
        categoria: "Bloco de Notas"
    },
    {
        id: "#003",
        nome: "Bolsa Mochila",
        img: "img/produto_bolsa_mochila_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Branco",
        categoria: "Bolsa Mochila"
    },
    {
        id: "#004",
        nome: "Camisa Gola Padre",
        img: "img/produto_camisa_gola_padre_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Branco",
        categoria: "Camisas"
    },
    {
        id: "#005",
        nome: "Camisa Gola Polo",
        img: "img/produto_camisa_gola_polo_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Preto",
        categoria: "Camisas"
    },
    {
        id: "#006",
        nome: "Camisa Manga Curta",
        img: "img/produto_camisa_manga_curta_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Preto",
        categoria: "Camisas"
    },
    {
        id: "#007",
        nome: "Camisa Manga Longa",
        img: "img/produto_camisa_manga_longa_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Preto",
        categoria: "Camisas"
    },
    {
        id: "#008",
        nome: "Caneca",
        img: "img/produto_caneca_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Preto",
        categoria: "Caneca"
    },
    {
        id: "#010",
        nome: "Ecobag",
        img: "img/produto_ecobag_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Bege",
        categoria: "Ecobag"
    },
    {
        id: "#011",
        nome: "Placa de Mesa MDF",
        img: "img/produto_placa_de_mesa_mdf_ilustrativa_01.jpg",
        desc: "Lorem ipsum",
        tamanho: "15x15",
        cor: "Branco",
        categoria: "Placa de Mesa"
    }
];
