//carousel

//Array storage class. Armazena cada instancia do objeto Carousel
let carouselArr = [];


//class Carousel
class Carousel {

    constructor(image, title, url) {
        this.image = image;
        this.title = title;
        this.url = url;
    }

    //variaveis estaticas para controle do carrossel
    static _items = null; //Array de objetos Carousel fornecidos no Start
    static _sequence = 0; //indice do item atual a ser exibido
    static _size = 0;     //Quantidade total de itens
    static _interval = null; //referencia ao setInterval para controle 
    
    
    /**
     * Inicializa o carrossel com array fornecido e dispara o intervalo de troca
     * Adicionada a chamada para configurar os botões após o DOM carregado
     */
    static Start(arr){
        if(arr){

            if(arr.length > 0){

                Carousel._items = arr;
                Carousel._sequence = 0;
                Carousel._size = arr.length;

                Carousel.Next(); // Exibe o primeiro item imediatamente

                //Configura o intervalo e invoca next para exibir o item
                Carousel._interval = setInterval(function() { Carousel.Next(); }, 4000);

                // Aguarda o DOM carregar para garantir que os botões existam
                if (document.readyState === 'loading') {
                    document.addEventListener('DOMContentLoaded', () => Carousel._setupButtons());
                } else {
                    Carousel._setupButtons();
                }
            
            }
            
        } else {
            throw "Method Start need a Array Variable.";
        }
    }

    /**
     * Metodo estatico next
     * Exibe o item atual (imagem e titulo com link)
     * Incrementa o contador para o proximo item, com loop infinito
     */
    static Next(){

        if(!Carousel._items || Carousel._size ===0) return; // verifica se há itens carregados

        // método auxiliar para exibir o item atual
        Carousel._displayItem(Carousel._sequence);
        
        // Avança para o próximo índice
        Carousel._sequence = (Carousel._sequence + 1) % Carousel._size;
    }

    /**
     * Método estático Previous
     * Exibe o item anterior e reinicia o intervalo automático
     */
    static Previous() {
        if(!Carousel._items || Carousel._size ===0) return;

        // Calcula o índice anterior (com loop infinito)
        const prevIndex = (Carousel._sequence - 1 + Carousel._size) % Carousel._size;
        Carousel._displayItem(prevIndex);
        Carousel._sequence = prevIndex;

        // Reinicia o intervalo para evitar troca imediata
        Carousel._resetInterval();
    }

    /**
     * Método auxiliar para exibir um item em um índice específico
     */
    static _displayItem(index) {
        const currentItem = Carousel._items[index];

        // Div 1: Imagem
        const carouselDiv = document.getElementById("carousel");
        if (!carouselDiv) return;
    
        carouselDiv.innerHTML = ''; // limpa conteudo anterior

        const imgElement = document.createElement("img");
        imgElement.src = "img" + "/" + currentItem.image;
        imgElement.alt = currentItem.title;
        carouselDiv.appendChild(imgElement);

        // Div 2: link e titulo
        const titleDiv = document.getElementById("carousel-title");
        if (titleDiv) {
            titleDiv.innerHTML = '';
            const linkElement = document.createElement("a");
            linkElement.href = currentItem.url;
            linkElement.textContent = currentItem.title;
            titleDiv.appendChild(linkElement);  
        }
    }

    /**
     * ADICIONADO: Reinicia o intervalo de troca automática
     */
    static _resetInterval() {
        if (Carousel._interval) {
            clearInterval(Carousel._interval);
        }
        Carousel._interval = setInterval(() => Carousel.Next(), 4000);
    }

    /**
     *  Configura os eventos dos botões que trocam as imagens
     */
    static _setupButtons() {
        const prevBtn = document.getElementById("prevBtn");
        const nextBtn = document.getElementById("nextBtn");

        if (prevBtn) {
            // Remove eventos anteriores para evitar duplicidade (caso Start seja chamado múltiplas vezes)
            prevBtn.removeEventListener("click", Carousel._handlePrevClick);
            prevBtn.addEventListener("click", Carousel._handlePrevClick);
        }
        if (nextBtn) {
            nextBtn.removeEventListener("click", Carousel._handleNextClick);
            nextBtn.addEventListener("click", Carousel._handleNextClick);
        }
    }

    /**
     * Handler para o botão anterior
     */
    static _handlePrevClick(e) {
        e.preventDefault();
        Carousel.Previous();
    }

    /**
     * Handler para o botão próximo
     */
    static _handleNextClick(e) {
        e.preventDefault();
     
        if(!Carousel._items || Carousel._size ===0) return;

        const nextIndex = (Carousel._sequence + 1) % Carousel._size;
        Carousel._displayItem(nextIndex);
        Carousel._sequence = nextIndex;
        Carousel._resetInterval();
    }
};

// Se os botões já existirem antes do Start, configura novamente 
// Isso cobre o caso de o script ser carregado depois dos botões no HTML
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        if (Carousel._items) Carousel._setupButtons();
    });
} else {
    if (Carousel._items) Carousel._setupButtons();
}