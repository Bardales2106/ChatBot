document.addEventListener('DOMContentLoaded', () => {
    let products = [];
    let cart = JSON.parse(localStorage.getItem('techstore_cart')) || [];

    const productGrid = document.getElementById('product-grid');
    const cartBtn = document.getElementById('cart-btn');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.getElementById('close-cart');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCounter = document.getElementById('cart-counter');

    // Load Products
    async function loadProducts() {
        try {
            const response = await fetch('products.json');
            products = await response.json();
            displayProducts(products);
        } catch (error) {
            console.error('Error cargando productos:', error);
            productGrid.innerHTML = '<p class="col-span-full text-center text-red-500">Error al cargar los productos.</p>';
        }
    }

    function displayProducts(productsToDisplay) {
        productGrid.innerHTML = productsToDisplay.map(product => `
            <div class="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition group">
                <div class="h-48 overflow-hidden relative">
                    <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover group-hover:scale-105 transition duration-300">
                    <span class="absolute top-2 right-2 bg-blue-600 text-white text-xs px-2 py-1 rounded-full">${product.category}</span>
                </div>
                <div class="p-6">
                    <h4 class="text-xl font-bold mb-2">${product.name}</h4>
                    <p class="text-gray-600 text-sm mb-4 h-12 overflow-hidden">${product.description}</p>
                    <div class="flex justify-between items-center">
                        <span class="text-2xl font-bold text-blue-600">$${product.price.toFixed(2)}</span>
                        <button onclick="addToCart(${product.id})" class="bg-gray-900 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition">
                            <i class="fas fa-cart-plus"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Cart Functions
    window.addToCart = (productId) => {
        const product = products.find(p => p.id === productId);
        const existingItem = cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({ ...product, quantity: 1 });
        }

        updateCart();
        showNotification(`${product.name} añadido al carrito`);
    };

    function updateCart() {
        localStorage.setItem('techstore_cart', JSON.stringify(cart));
        renderCart();
        
        const count = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCounter.innerText = count;
    }

    function renderCart() {
        if (cart.length === 0) {
            cartItems.innerHTML = '<p class="text-center text-gray-500 py-8">Tu carrito está vacío</p>';
            cartTotal.innerText = '$0.00';
            return;
        }

        cartItems.innerHTML = cart.map(item => `
            <div class="flex items-center mb-4 border-b pb-4">
                <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded mr-4">
                <div class="flex-grow">
                    <h5 class="font-bold text-sm">${item.name}</h5>
                    <p class="text-blue-600 font-bold">$${item.price.toFixed(2)} x ${item.quantity}</p>
                </div>
                <div class="flex items-center space-x-2">
                    <button onclick="changeQuantity(${item.id}, -1)" class="text-gray-500 hover:text-red-500"><i class="fas fa-minus-circle"></i></button>
                    <button onclick="changeQuantity(${item.id}, 1)" class="text-gray-500 hover:text-green-500"><i class="fas fa-plus-circle"></i></button>
                </div>
            </div>
        `).join('');

        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        cartTotal.innerText = `$${total.toFixed(2)}`;
    }

    window.changeQuantity = (id, delta) => {
        const item = cart.find(i => i.id === id);
        if (item) {
            item.quantity += delta;
            if (item.quantity <= 0) {
                cart = cart.filter(i => i.id !== id);
            }
            updateCart();
        }
    };

    function showNotification(msg) {
        const toast = document.createElement('div');
        toast.className = 'fixed bottom-24 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-2xl z-[100] transition-opacity duration-300';
        toast.innerText = msg;
        document.body.appendChild(toast);
        setTimeout(() => {
            toast.classList.add('opacity-0');
            setTimeout(() => toast.remove(), 300);
        }, 2000);
    }

    // Event Listeners for Cart UI
    cartBtn.addEventListener('click', () => {
        cartModal.classList.remove('hidden');
        renderCart();
    });

    closeCart.addEventListener('click', () => {
        cartModal.classList.add('hidden');
    });

    // ChatBot Logic
    const toggleChat = document.getElementById('toggle-chatbot');
    const closeChat = document.getElementById('close-chatbot');
    const chatWindow = document.getElementById('chatbot-window');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatMessages = document.getElementById('chat-messages');

    toggleChat.addEventListener('click', () => {
        chatWindow.classList.toggle('active');
    });

    closeChat.addEventListener('click', () => {
        chatWindow.classList.remove('active');
    });

    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const msg = chatInput.value.trim();
        if (!msg) return;

        addMessage(msg, 'user');
        chatInput.value = '';

        // Simulate Bot response
        setTimeout(() => {
            const response = getBotResponse(msg);
            addMessage(response, 'bot');
        }, 800);
    });

    function addMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-message ${sender === 'user' ? 'user-message' : 'bot-message'}`;
        msgDiv.innerText = text;
        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function getBotResponse(input) {
        const lowerInput = input.toLowerCase();
        
        if (lowerInput.includes('hola') || lowerInput.includes('buenos días')) {
            return "¡Hola! Bienvenido a TechStore. ¿Buscas algún producto tecnológico en particular?";
        }
        if (lowerInput.includes('laptop') || lowerInput.includes('computadora')) {
            return "Tenemos excelentes laptops, como la Laptop Pro 16. Es ideal para trabajo pesado.";
        }
        if (lowerInput.includes('celular') || lowerInput.includes('teléfono') || lowerInput.includes('smartphone')) {
            return "Nuestro Smartphone X10 es el más vendido, con una cámara increíble.";
        }
        if (lowerInput.includes('precio') || lowerInput.includes('cuánto cuesta')) {
            return "Nuestros precios varían según el producto. Puedes verlos en el catálogo principal.";
        }
        if (lowerInput.includes('envío') || lowerInput.includes('delivery')) {
            return "Hacemos envíos a todo el país en menos de 48 horas.";
        }
        if (lowerInput.includes('gracias')) {
            return "¡De nada! Estoy aquí si necesitas algo más.";
        }
        
        return "Interesante pregunta. Como especialista en tecnología, te recomiendo revisar nuestro catálogo de 'Novedades' o decirme si buscas algo como laptops, celulares o audio.";
    }

    // Initialize
    loadProducts();
    updateCart();
});
