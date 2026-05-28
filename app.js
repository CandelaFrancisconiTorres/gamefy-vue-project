/* LOCAL STORAGE */
const STORAGE_KEY = "carrito";

function loadCart(){
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
}

function saveCart(carrito){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}


/* APP */
const app = Vue.createApp({
    data() {
        return {
            mensaje: '',
            carrito: [], // productos agregados
            carritoCount: 0,
            flag: true, // 
            mostrarCarrito: false, // controla la lista de carrito
            mostrarOrden: false,
            filtroTexto: "",
            filtroOrden: "", /* precio ascendente/descendente */

            juegos: [
                {
                    id: 1,
                    nombre: 'League of Legends',
                    imagen: 'images/leage-of-legends.jpg',
                    descripcion: "League of Legends (LoL) es un videojuego de estrategia en tiempo real, desarrollado por Riot Games. Dos equipos de cinco jugadores compiten para destruir la base principal (Nexo) del equipo contrario en un mapa llamado La Grieta del Invocador.",
                    categoria: "MOBA",
                    precio: 0,
                    oferta: false
                }, {
                    id: 2,
                    nombre: 'Counter Strike 2',
                    imagen: 'images/counter-strike-2.jpg',
                    descripcion: "Counter-Strike 2 es un shooter táctico multijugador en primera persona, donde dos equipos compiten para completar diferentes objetivos, según el modo de juego seleccionado. Los jugadores se dividen en dos equipos, los antiterroristas (CT) y los terroristas (T).",
                    categoria: "Shooter",
                    precio: 0,
                    oferta: false
                }, {
                    id: 3,
                    nombre: 'Diablo® IV',
                    imagen: 'images/diablo-iv.jpg',
                    descripcion: "Diablo IV es un videojuego de rol de acción y fantasía oscura desarrollado por Blizzard Entertainment.Está centrada en el regreso de Lilith, la hija de Mefisto, al mundo de Santuario. Se caracteriza por un mundo abierto explorable, combate contra hordas de monstruos y la búsqueda de botín para mejorar el personaje.",
                    categoria: "ARPG",
                    precio: 85590,
                    oferta: true
                }, {
                    id: 4,
                    nombre: 'Teamfight Tactics',
                    imagen: 'images/teamfight-tactics.jpg',
                    descripcion: "Teamfight Tactics es un juego estratégico de combates automáticos en el que los jugadores reclutan a campeones para sobreponerse a sus oponentes.",
                    categoria: "Autochess",
                    precio: 0,
                    oferta: false
                }, {
                    id: 5,
                    nombre: 'Forza Horizon 6',
                    imagen: 'images/forza-horizon6.jpg',
                    descripcion: "Forza Horizon 6 es un juego de carreras de mundo abierto ambientado en Japón. El mapa del juego es el más grande de la franquicia y la zona de Tokio se considera su espacio de conducción más complejo e intrincado, siendo cinco veces más grande que cualquier otra ciudad del Festival Horizon.",
                    categoria: "Races",
                    precio: 93878,
                    oferta: true
                }, {
                    id: 6,
                    nombre: 'Crusader Kings III',
                    imagen: 'images/crusader-kings-III.jpg',
                    descripcion: "Crusader Kings III es un juego de gran estrategia y un simulador de dinastías ambientado en la Edad Media, entre la era vikinga y la caída de Constantinopla.",
                    categoria: "Strategy",
                    precio: 59907,
                    oferta: true
                }, {
                    id: 7,
                    nombre: 'Pacific Drive',
                    imagen: 'images/pacific-drive.jpg',
                    descripcion: "Pacific Drive es un juego de supervivencia de conducción en primera persona basado en partidas únicas. Tu automóvil es tu única compañía mientras vas por un noroeste del Pacífico reimaginado, lleno de anomalías.",
                    categoria: "Survival",
                    precio: 9500,
                    oferta: true
                }, {
                    id: 8,
                    nombre: 'STAR WARS™ Battlefront™ II',
                    descripcion: "Star Wars Battlefront II es un videojuego de disparos en tercera y primera persona, el cual tiene lugar en el universo de Star Wars.",
                    categoria: "Shooter",
                    imagen: 'images/sw-bf.jpg',
                    precio: 19600,
                    oferta: true
                }, {
                    id: 9,
                    nombre: 'Phasmophobia',
                    imagen: 'images/phasmophobia.jpg',
                    descripcion: "Phasmophobia es un juego de terror psicológico cooperativo en línea para 4 jugadores. La actividad paranormal está en aumento y depende de ti y de tu equipo usar todo el equipo de caza de fantasmas a tu disposición para reunir la mayor cantidad de evidencia posible.",
                    categoria: "Psychological Horror Game",
                    precio: 16284,
                    oferta: false
                }, {
                    id: 10,
                    nombre: 'Skyrim',
                    imagen: 'images/skyrim.jpg',
                    descripcion: "The Elder Scrolls V: Skyrim es un videojuego de rol de acción de mundo abierto desarrollado por Bethesda Game Studios y publicado por Bethesda Softworks.",
                    categoria: "RPG",
                    precio: 61620,
                    oferta: false
                }
            ]
        }
    }, 
    computed:{
        juegosFiltrados(){
            let resultado = this.juegos;

            if(this.filtroTexto){ /* filtrar por nombre */
                resultado = resultado.filter(j => j.nombre.toLowerCase().includes(this.filtroTexto.toLowerCase()) ||
                                                  j.categoria.toLowerCase().includes(this.filtroTexto.toLowerCase())
                );
            }

            if(this.filtroOrden === "precio-asc"){ /*filtrar por precio*/
                resultado = [...resultado].sort((a,b) => this.calcularPrecio(a) - this.calcularPrecio(b));
            }
            if(this.filtroOrden === "precio-desc"){ /*filtrar por precio*/
                resultado = [...resultado].sort((a,b) => this.calcularPrecio(b) - this.calcularPrecio(a));
            }
            if(this.filtroOrden === "az"){ /*filtrar por precio*/
                resultado = [...resultado].sort((a,b) => a.nombre.localeCompare(b.nombre));
            }
            if(this.filtroOrden === "za"){ /*filtrar por precio*/
                resultado = [...resultado].sort((a,b) => b.nombre.localeCompare(a.nombre));
            }
            return resultado;
        }
    }, 
    mounted(){
        this.carrito = loadCart();
        this.carritoCount = 0;

        this.carrito.forEach(item => {
            this.carritoCount += item.cantidad;
        });
        },
    methods: {
        agregarAlPedido(id){
            const juego = this.juegos.find(p => p.id === id);
            if(!juego) return; 

            const itemEnCarrito = this.carrito.find(p => p.id === id);
                
            if(itemEnCarrito){
                itemEnCarrito.cantidad += 1;
            }else{
                this.carrito.push({
                    id: juego.id,
                    nombre: juego.nombre,
                    precio: this.calcularPrecio(juego),
                    cantidad: 1
                });
            }

            this.carritoCount += 1;

            saveCart(this.carrito);
        },
        eliminarDelCarrito(id){
            const item = this.carrito.find(p => p.id === id);

            if(item){
                this.carritoCount -= item.cantidad;
            }

            this.carrito = this.carrito.filter(p => p.id !== id);

            saveCart(this.carrito);
        },
        vaciarCarrito(){
            this.carrito = [];
            this.carritoCount = 0;
            localStorage.removeItem(STORAGE_KEY);
        },
        calcularPrecio(juego){
            let precioFinal = juego.precio;

            if(juego.oferta){
                precioFinal = juego.precio * 0.9;
            }
            return precioFinal;
        },
        calcularTotalCarrito(){
            let total = 0;

            this.carrito.forEach(item => {
                total += item.precio * item.cantidad;
            });
            return total;
        }
        
    }

})
app.mount('#app')
