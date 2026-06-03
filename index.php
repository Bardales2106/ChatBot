<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>TechStore - E-commerce de Tecnología</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css">
    <style>
        .cart-count {
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: #ef4444;
            color: white;
            border-radius: 50%;
            padding: 2px 6px;
            font-size: 10px;
        }
        #chatbot-window {
            display: none;
            flex-direction: column;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
            transition: all 0.3s ease;
        }
        #chatbot-window.active {
            display: flex;
        }
        .chat-message {
            margin-bottom: 10px;
            padding: 8px 12px;
            border-radius: 15px;
            max-width: 80%;
        }
        .bot-message {
            background-color: #f3f4f6;
            align-self: flex-start;
        }
        .user-message {
            background-color: #3b82f6;
            color: white;
            align-self: flex-end;
        }
    </style>
</head>
<body class="bg-gray-50 text-gray-900 font-sans">

    <!-- Header -->
    <header class="bg-white shadow-sm sticky top-0 z-50">
        <div class="container mx-auto px-4 py-4 flex justify-between items-center">
            <h1 class="text-2xl font-bold text-blue-600 flex items-center">
                <i class="fas fa-microchip mr-2"></i> TechStore
            </h1>
            
            <nav class="hidden md:flex space-x-8">
                <a href="#" class="hover:text-blue-600">Inicio</a>
                <a href="#" class="hover:text-blue-600">Productos</a>
                <a href="#" class="hover:text-blue-600">Categorías</a>
            </nav>

            <div class="flex items-center space-x-4">
                <div class="relative cursor-pointer" id="cart-btn">
                    <i class="fas fa-shopping-cart text-xl"></i>
                    <span id="cart-counter" class="cart-count">0</span>
                </div>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="bg-blue-600 text-white py-16">
        <div class="container mx-auto px-4 text-center">
            <h2 class="text-4xl md:text-5xl font-bold mb-4">Lo mejor en tecnología</h2>
            <p class="text-xl mb-8">Descubre las últimas innovaciones al mejor precio.</p>
            <a href="#productos" class="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition">Comprar Ahora</a>
        </div>
    </section>

    <!-- Main Content -->
    <main class="container mx-auto px-4 py-12" id="productos">
        <h3 class="text-3xl font-bold mb-8 text-center">Nuestros Productos</h3>
        <div id="product-grid" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <!-- Los productos se cargarán aquí con JS -->
        </div>
    </main>

    <!-- Cart Sidebar (Modal) -->
    <div id="cart-modal" class="fixed inset-0 bg-black bg-opacity-50 z-[60] hidden">
        <div class="absolute right-0 top-0 h-full w-full max-w-md bg-white shadow-xl flex flex-col">
            <div class="p-6 border-b flex justify-between items-center">
                <h4 class="text-xl font-bold">Tu Carrito</h4>
                <button id="close-cart" class="text-gray-500 hover:text-gray-700">
                    <i class="fas fa-times text-xl"></i>
                </button>
            </div>
            <div id="cart-items" class="flex-grow overflow-y-auto p-6">
                <!-- Items del carrito -->
            </div>
            <div class="p-6 border-t bg-gray-50">
                <div class="flex justify-between items-center mb-4">
                    <span class="text-lg font-bold">Total:</span>
                    <span id="cart-total" class="text-xl font-bold text-blue-600">$0.00</span>
                </div>
                <button class="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition">
                    Finalizar Compra
                </button>
            </div>
        </div>
    </div>

    <!-- ChatBot Widget -->
    <div class="fixed bottom-6 right-6 z-50">
        <!-- Chat Window -->
        <div id="chatbot-window" class="bg-white rounded-2xl w-80 md:w-96 h-[500px] mb-4 overflow-hidden border">
            <!-- Chat Header -->
            <div class="bg-blue-600 text-white p-4 flex justify-between items-center">
                <div class="flex items-center">
                    <div class="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-2">
                        <i class="fas fa-robot text-blue-600"></i>
                    </div>
                    <div>
                        <p class="font-bold leading-none">TechAssistant</p>
                        <p class="text-xs text-blue-100">En línea</p>
                    </div>
                </div>
                <button id="close-chatbot" class="text-white">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            
            <!-- Chat Messages -->
            <div id="chat-messages" class="flex-grow p-4 overflow-y-auto flex flex-col bg-white">
                <div class="chat-message bot-message">
                    ¡Hola! Soy TechAssistant. ¿En qué puedo ayudarte hoy con nuestra tecnología?
                </div>
            </div>

            <!-- Chat Input -->
            <div class="p-4 border-t">
                <form id="chat-form" class="flex space-x-2">
                    <input type="text" id="chat-input" placeholder="Escribe tu mensaje..." class="flex-grow px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600">
                    <button type="submit" class="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition">
                        <i class="fas fa-paper-plane"></i>
                    </button>
                </form>
            </div>
        </div>

        <!-- Toggle Button -->
        <button id="toggle-chatbot" class="bg-blue-600 text-white w-14 h-14 rounded-full shadow-lg flex items-center justify-center hover:bg-blue-700 transition transform hover:scale-110">
            <i class="fas fa-comments text-2xl"></i>
        </button>
    </div>

    <footer class="bg-gray-800 text-white py-12">
        <div class="container mx-auto px-4 text-center">
            <p>&copy; 2026 TechStore. Todos los derechos reservados.</p>
        </div>
    </footer>

    <script src="app.js"></script>
</body>
</html>
