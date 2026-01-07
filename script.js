// MistMe Co. - Complete JavaScript with 40 Products
// Product images: Perfumes (1-60), Body Mists (61-65), Car Fresheners (66-70)

const products = [
    // FOR HER - 15 Women Perfumes
    { id: 1, name: "Velvet Bloom", category: "women", price: 50, description: "A smooth feminine scent built around velvety rose petals and powdery iris", scent: "floral", mainImage: "her/1.jpg", detailImage: "her/2.jpg", isBestSeller: true, isNew: false, scentNotes: "Main accords: Powdery rose, Soft musk, Iris, Light vanilla<br>Soft musk elevates the floral heart while a touch of vanilla adds a warm, comforting glow." },
    { id: 2, name: "Rosé Whisper", category: "women", price: 45, description: "A bright rosy scent blended with juicy red berries", scent: "floral", mainImage: "her/3.jpg", detailImage: "her/4.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Fresh rose, Red berries, Lychee, Clean musk<br>Lychee adds freshness while clean musk settles into a soft, romantic finish." },
    { id: 3, name: "Luna Belle", category: "women", price: 55, description: "A moonlit floral perfume focused on pure jasmine and orange blossom", scent: "floral", mainImage: "her/5.jpg", detailImage: "her/6.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Jasmine sambac, White musk, Orange blossom, Soft woods<br>White musk adds purity while subtle woods create a smooth, elegant dry down." },
    { id: 4, name: "Blossom Aura", category: "women", price: 40, description: "Fruity florals swirl with juicy peach and bright nectarine", scent: "floral", mainImage: "her/7.jpg", detailImage: "her/8.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Peach blossom, Nectarine, Peony, Soft amber<br>The peony heart feels airy and youthful, finishing with a mild amber glow." },
    { id: 5, name: "Eternal Petals", category: "women", price: 53, description: "A clean floral scent reminiscent of fresh morning air", scent: "fresh", mainImage: "her/9.jpg", detailImage: "her/10.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Lily of the valley, Fresh florals, Clean aldehydes, Soft wood<br>Dewy petals meet sparkling aldehydes for a long-lasting freshness." },
    { id: 6, name: "Floral Desire", category: "women", price: 60, description: "A seductive blend for floral-lovers", scent: "floral", mainImage: "her/11.jpg", detailImage: "her/12.jpg", isBestSeller: true, isNew: false, scentNotes: "Main accords: Sweet rose, Vanilla cream, White florals, Warm amber<br>Creamy vanilla melts into sweet rose while warm amber adds depth." },
    { id: 7, name: "Serenity Rose", category: "women", price: 48, description: "Cooling rose water meets calming amber", scent: "floral", mainImage: "her/13.jpg", detailImage: "her/14.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Rose water, Soft amber, Light musk, Hints of bergamot<br>Light musk creates a serene, long-lasting base—soft, gentle, peaceful." },
    { id: 8, name: "Pearl Mist", category: "women", price: 43, description: "A watery, refreshing floral with a hint of pear", scent: "fresh", mainImage: "her/15.jpg", detailImage: "her/16.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Aquatic florals, Jasmine tea, Fresh pear, Clean musk<br>Light, breathable, and ideal for humid weather." },
    { id: 9, name: "Amber Blossom", category: "women", price: 65, description: "A cozy amber floral with creamy warmth", scent: "oriental", mainImage: "her/17.jpg", detailImage: "her/18.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Amber resin, Warm florals, Benzoin, Vanilla<br>Perfect for evening wear—rich but not overpowering." },
    { id: 10, name: "Bloom Enchanté", category: "women", price: 57, description: "Sweet floral-gourmand with a magical feel", scent: "floral", mainImage: "her/19.jpg", detailImage: "her/20.jpg", isBestSeller: true, isNew: false, scentNotes: "Main accords: Sugared petals, Vanilla orchid, Pink berries, Soft musk<br>Sweet, charming, enchanting." },
    { id: 11, name: "Crystal Velvet", category: "women", price: 70, description: "Smooth and velvety, with iris giving a luxurious powder note", scent: "floral", mainImage: "her/21.jpg", detailImage: "her/22.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Iris, Powdered vanilla, White musk, Heliotrope<br>White musk keeps it clean, while heliotrope adds creamy softness." },
    { id: 12, name: "Soft Magnolia", category: "women", price: 49, description: "A gentle floral with clean magnolia and lemony freshness", scent: "floral", mainImage: "her/23.jpg", detailImage: "her/24.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Magnolia petals, Fresh citrus, Light woods, Soft musk<br>Soft, elegant, refined." },
    { id: 13, name: "Aurora Grace", category: "women", price: 42, description: "Fruity-floral brightness radiates from raspberry and peony", scent: "floral", mainImage: "her/25.jpg", detailImage: "her/26.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Raspberry, Peony, Violet, Airy musk<br>Violet softens the blend, creating a sweet, graceful daytime scent." },
    { id: 14, name: "Pink Reverie", category: "women", price: 39, description: "Sweet and dreamy—like a pink cloud of berries and soft florals", scent: "floral", mainImage: "her/27.jpg", detailImage: "her/28.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Cotton candy, Soft florals, Strawberry, Powder musk<br>Youthful, playful, and soft." },
    { id: 15, name: "Vanilla Charm", category: "women", price: 54, description: "A cozy, creamy vanilla scent with cashmere-like warmth", scent: "oriental", mainImage: "her/29.jpg", detailImage: "her/30.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Warm vanilla, Tonka bean, Soft orchid, Cashmere woods<br>Perfect for vanilla lovers seeking elegance without heaviness." },
    
    // FOR HIM - 15 Men Perfumes
    { id: 16, name: "Midnight Valor", category: "men", price: 65, description: "A bold, masculine scent with smoky woods and deep spices", scent: "woody", mainImage: "him/31.jpg", detailImage: "him/32.jpg", isBestSeller: true, isNew: false, scentNotes: "Main accords: Black pepper, Smoky woods, Patchouli, Leather<br>Leather adds strength, perfect for night use." },
    { id: 17, name: "Ocean Nomad", category: "men", price: 55, description: "A fresh marine perfume with salty oceanic clarity", scent: "fresh", mainImage: "him/33.jpg", detailImage: "him/34.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Sea salt, Marine citrus, Aquatic herbs, Driftwood<br>Great for daily wear." },
    { id: 18, name: "Shadow Noir", category: "men", price: 70, description: "Smoky, mysterious, masculine", scent: "woody", mainImage: "him/35.jpg", detailImage: "him/36.jpg", isBestSeller: true, isNew: false, scentNotes: "Main accords: Black spice, Dark woods, Incense, Soft amber<br>Best for men who like deep evening scents." },
    { id: 19, name: "Royal Musk", category: "men", price: 60, description: "Smooth, clean musk with woody warmth", scent: "oriental", mainImage: "him/37.jpg", detailImage: "him/38.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: White musk, Sandalwood, Warm amber, Gentle herbs<br>Classic masculine elegance." },
    { id: 20, name: "Citrus Nova", category: "men", price: 45, description: "A bright, energetic burst of lime and grapefruit", scent: "citrus", mainImage: "him/39.jpg", detailImage: "him/40.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Lime zest, Bergamot, Grapefruit peel, Clean musk<br>Fresh, modern, perfect for daytime use." },
    { id: 21, name: "Vanilla Storm", category: "men", price: 58, description: "Warm, cozy and slightly sweet", scent: "oriental", mainImage: "him/41.jpg", detailImage: "him/42.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Creamy vanilla, Tonka bean, Sweet caramel, Light spice<br>Masculine yet irresistible." },
    { id: 22, name: "Ocean Vanilla", category: "men", price: 53, description: "A surprising blend of aquatic freshness and soft vanilla warmth", scent: "fresh", mainImage: "him/43.jpg", detailImage: "him/44.jpg", isBestSeller: true, isNew: false, scentNotes: "Main accords: Sea spray, Salted air, Vanilla driftwood, Light musk<br>Refreshing yet soft enough for casual wear." },
    { id: 23, name: "Spice Voyage", category: "men", price: 62, description: "A bold yet clean citrus-spice combination", scent: "oriental", mainImage: "him/45.jpg", detailImage: "him/46.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Blood orange, Lime, Pink pepper, Ginger<br>Energetic and modern." },
    { id: 24, name: "Aqua Rush", category: "men", price: 49, description: "Crisp bergamot and exotic yuzu", scent: "fresh", mainImage: "him/47.jpg", detailImage: "him/48.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Bergamot, Yuzu, Aquatic accord, Green tea leaf<br>Ideal for hot days or casual wear." },
    { id: 25, name: "Sweet Lime", category: "men", price: 56, description: "A distinctive interplay: zesty lime meets soft fruity-green", scent: "citrus", mainImage: "him/49.jpg", detailImage: "him/50.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Lime zest, Blackcurrant bud, Vanilla pod, Soft amber<br>Stylish and slightly unconventional." },
    { id: 26, name: "Tropical Breeze", category: "men", price: 43, description: "A vacation-style scent with sweet tropical pineapple", scent: "citrus", mainImage: "him/51.jpg", detailImage: "him/52.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Pineapple, Coconut milk, Lime, Aquatic air<br>Perfect for holidays and summer days." },
    { id: 27, name: "Citrus Tea", category: "men", price: 47, description: "Herbaceous lime leaf and lemongrass", scent: "citrus", mainImage: "him/53.jpg", detailImage: "him/54.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Lime leaf, Lemongrass, Green tea, Fresh ozone<br>Fresh, herbal, and modern." },
    { id: 28, name: "Vanilla Coffee", category: "men", price: 59, description: "A gourmand-coffee scent that's warm and comforting", scent: "oriental", mainImage: "him/55.jpg", detailImage: "him/56.jpg", isBestSeller: true, isNew: false, scentNotes: "Main accords: Soft espresso, Vanilla cream, Warm sugar, Light cocoa<br>Like a cozy café morning." },
    { id: 29, name: "Vanilla Breeze", category: "men", price: 50, description: "Gentle and smooth—vanilla orchid and soft musk", scent: "fresh", mainImage: "him/57.jpg", detailImage: "him/58.jpg", isBestSeller: false, isNew: false, scentNotes: "Main accords: Vanilla orchid, Soft musk, Light citrus, Powdered sugar<br>Great for daily wear." },
    { id: 30, name: "Herbal Night", category: "men", price: 52, description: "A fresh-herbal fragrance with a citrus twist", scent: "fresh", mainImage: "him/59.jpg", detailImage: "him/60.jpg", isBestSeller: false, isNew: true, scentNotes: "Main accords: Lime zest, Green herbs, Fresh basil, Cool ozone<br>Refreshing yet sophisticated." },
    
    // BODY MISTS - 5 Products
    { id: 31, name: "Summer Splash", category: "body-mist", price: 20, description: "A juicy tropical burst with sparkling citrus", scent: "citrus", mainImage: "bodym/61.jpg", detailImage: null, isBestSeller: true, isNew: false, scentNotes: "Bright, lightweight, energizing. Perfect for hot summer days." },
    { id: 32, name: "Velour Bloom", category: "body-mist", price: 22, description: "A soft and comforting fruity-floral scent", scent: "floral", mainImage: "bodym/62.jpg", detailImage: null, isBestSeller: false, isNew: false, scentNotes: "Juicy freshness that settles into a gentle, powdery sweetness. Cozy and feminine." },
    { id: 33, name: "Silk Whisper", category: "body-mist", price: 19, description: "Clean, airy, and elegant", scent: "fresh", mainImage: "bodym/63.jpg", detailImage: null, isBestSeller: false, isNew: true, scentNotes: "Like freshly washed silk fabric—light citrus freshness blended with calming tea notes." },
    { id: 34, name: "Bare Petals", category: "body-mist", price: 21, description: "A fresh floral scent that feels natural and soft", scent: "floral", mainImage: "bodym/64.jpg", detailImage: null, isBestSeller: false, isNew: false, scentNotes: "Delicate petals in morning dew, giving a graceful and romantic vibe." },
    { id: 35, name: "Honey Veil", category: "body-mist", price: 23, description: "Warm, lightly sweet, and comforting", scent: "oriental", mainImage: "bodym/65.jpg", detailImage: null, isBestSeller: true, isNew: false, scentNotes: "The honey note is smooth rather than sugary, blended with soft fruity tones." },
    
    // CAR AIR FRESHENERS - 5 Products
    { id: 36, name: "Velour Bloom", category: "car-freshener", price: 15, description: "Soft fruity-floral with creamy smoothness", scent: "floral", mainImage: "carairf/66.jpg", detailImage: null, isBestSeller: false, isNew: false, scentNotes: "Cozy and feminine, adapted for a car environment." },
    { id: 37, name: "Forest Calm", category: "car-freshener", price: 16, description: "A calming, nature-inspired scent", scent: "fresh", mainImage: "carairf/67.jpg", detailImage: null, isBestSeller: true, isNew: false, scentNotes: "Evokes the freshness of a quiet forest. Brings nature into your car." },
    { id: 38, name: "Cashmere Wood", category: "car-freshener", price: 17, description: "Warm, woody, and smooth", scent: "woody", mainImage: "carairf/68.jpg", detailImage: null, isBestSeller: false, isNew: true, scentNotes: "Like soft cashmere blended with natural woods, giving a cozy and elegant atmosphere." },
    { id: 39, name: "Citrus Linen", category: "car-freshener", price: 15, description: "Fresh and clean, combining bright citrus", scent: "citrus", mainImage: "carairf/69.jpg", detailImage: null, isBestSeller: true, isNew: false, scentNotes: "Bright citrus with the crispness of linen for a refreshing car scent." },
    { id: 40, name: "Midnight Vanilla", category: "car-freshener", price: 16, description: "A rich, comforting vanilla fragrance", scent: "oriental", mainImage: "carairf/70.jpg", detailImage: null, isBestSeller: false, isNew: false, scentNotes: "With a hint of warmth, perfect for creating a cozy evening mood inside the car." }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('mistmeco-cart')) || [];
let currentProduct = null;
let currentSize = '30ml'; // Default size
let currentPrice = 0; // Current calculated price

// Size pricing - Additional cost for each size
const SIZE_PRICING = {
    '30ml': 0,    // Base price (no additional cost)
    '50ml': 5,    // Base price + RM5
    '100ml': 10   // Base price + RM10
};

// Calculate price based on size
function calculatePrice(basePrice, size) {
    return basePrice + SIZE_PRICING[size];
}

// Cart Functions
function addToCart(productId, quantity = 1, size = '30ml') {
    const product = products.find(p => p.id === productId);
    if (!product) { showToast('⚠ Product not found!'); return; }
    
    // Calculate price with size
    const finalPrice = calculatePrice(product.price, size);
    
    // Check if same product with same size exists
    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) { 
        existingItem.quantity += quantity;
    } else { 
        cart.push({ 
            ...product, 
            quantity: quantity,
            size: size,
            price: finalPrice // Store the calculated price
        }); 
    }
    
    localStorage.setItem('mistmeco-cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
    showToast(`✓ ${product.name} (${size}) added to cart!`);
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    localStorage.setItem('mistmeco-cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
    showToast('✓ Item removed from cart');
}

function updateCartQuantity(productId, change, size) {
    const item = cart.find(item => item.id === productId && item.size === size);
    if (!item) return;
    item.quantity = Math.max(1, Math.min(10, item.quantity + change));
    localStorage.setItem('mistmeco-cart', JSON.stringify(cart));
    updateCartCount();
    updateCartModal();
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll('.cart-count').forEach(el => { el.textContent = totalItems; });
}

function updateCartModal() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSubtotal = document.getElementById('cart-subtotal');
    if (!cartItemsContainer || !cartSubtotal) return;
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        cartSubtotal.textContent = 'RM0';
        return;
    }
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image" style="background: url('${item.mainImage}') center/cover;"></div>
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p class="cart-item-size">Size: ${item.size}</p>
                <p class="cart-item-price">RM${item.price}</p>
                <div class="cart-item-quantity">
                    <button onclick="updateCartQuantity(${item.id}, -1, '${item.size}')" class="qty-cart-btn">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateCartQuantity(${item.id}, 1, '${item.size}')" class="qty-cart-btn">+</button>
                </div>
            </div>
            <div class="cart-item-actions">
                <p style="font-weight: 600; color: #b7825f;">RM${item.price * item.quantity}</p>
                <button class="remove-item" onclick="removeFromCart(${item.id}, '${item.size}')">Remove</button>
            </div>
        </div>
    `).join('');
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartSubtotal.textContent = `RM${subtotal}`;
}

// Toast Notification
function showToast(message) {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        toast.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg><span id="toast-message"></span>';
        document.body.appendChild(toast);
    }
    document.getElementById('toast-message').textContent = message;
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 3000);
}

// Modal Functions
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (modalId === 'cart-modal') { updateCartModal(); }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.remove('active');
    document.body.style.overflow = '';
}

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    currentProduct = product;
    currentSize = '30ml'; // Reset to default size
    currentPrice = product.price; // Reset to base price
    
    const mainImage = document.querySelector('.main-product-image');
    if (mainImage) {
        mainImage.style.backgroundImage = `url('${product.mainImage}')`;
        mainImage.style.backgroundSize = 'cover';
        mainImage.style.backgroundPosition = 'center';
    }
    const thumbnails = document.querySelectorAll('.thumbnail');
    if (thumbnails.length > 0) {
        thumbnails[0].style.backgroundImage = `url('${product.mainImage}')`;
        thumbnails[0].style.backgroundSize = 'cover';
        thumbnails[0].style.backgroundPosition = 'center';
        if (product.detailImage && thumbnails.length > 1) {
            thumbnails[1].style.backgroundImage = `url('${product.detailImage}')`;
            thumbnails[1].style.backgroundSize = 'cover';
            thumbnails[1].style.backgroundPosition = 'center';
            thumbnails[1].style.display = 'block';
            if (thumbnails.length > 2) thumbnails[2].style.display = 'none';
        } else {
            if (thumbnails.length > 1) thumbnails[1].style.display = 'none';
            if (thumbnails.length > 2) thumbnails[2].style.display = 'none';
        }
    }
    thumbnails.forEach((thumb, index) => {
        thumb.onclick = () => {
            thumbnails.forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            if (index === 0) { mainImage.style.backgroundImage = `url('${product.mainImage}')`; }
            else if (index === 1 && product.detailImage) { mainImage.style.backgroundImage = `url('${product.detailImage}')`; }
        };
    });
    
    document.getElementById('modal-product-name').textContent = product.name;
    document.getElementById('modal-product-price').textContent = `RM${product.price}`;
    document.getElementById('modal-product-description').textContent = product.description;
    document.getElementById('modal-scent-notes').innerHTML = product.scentNotes;
    
    // Setup size selection with pricing
    const sizeOptions = document.querySelectorAll('.size-option');
    sizeOptions.forEach(option => {
        option.classList.remove('active');
        option.onclick = () => {
            sizeOptions.forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            currentSize = option.textContent;
            currentPrice = calculatePrice(product.price, currentSize);
            document.getElementById('modal-product-price').textContent = `RM${currentPrice}`;
        };
    });
    // Set first option as active (30ml)
    if (sizeOptions.length > 0) {
        sizeOptions[0].classList.add('active');
    }
    
    const relatedProducts = products.filter(p => p.id !== productId && p.category === product.category).slice(0, 3);
    document.getElementById('related-products').innerHTML = relatedProducts.map(p => `
        <div class="product-card" onclick="openProductModal(${p.id})" style="cursor: pointer;">
            <div class="product-image" style="height: 150px; background: url('${p.mainImage}') center/cover"></div>
            <div class="product-info" style="padding: 1rem">
                <h4 style="font-size: 0.95rem; margin-bottom: 0.5rem">${p.name}</h4>
                <p class="product-price" style="font-size: 1.1rem">RM${p.price}</p>
            </div>
        </div>
    `).join('');
    openModal('product-modal');
}

// Product Rendering
function createProductCard(product) {
    return `
        <div class="product-card" onclick="openProductModal(${product.id})">
            <div class="product-image" style="background: url('${product.mainImage}') center/cover;">
            </div>
            <div class="product-info">
                <p class="product-category">${formatCategory(product.category)}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">RM${product.price}</span>
                    <button class="add-to-cart-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <circle cx="9" cy="21" r="1"></circle>
                            <circle cx="20" cy="21" r="1"></circle>
                            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    `;
}

function formatCategory(category) {
    const map = { 'women': 'For Her', 'men': 'For Him', 'body-mist': 'Body Mist', 'car-freshener': 'Car Air Freshener' };
    return map[category] || category;
}

function renderProducts(containerId, productsToRender) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = productsToRender.map(createProductCard).join('');
}

// Search Functionality
function initializeSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    if (!searchInput || !searchResults) return;
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        const query = e.target.value.trim().toLowerCase();
        if (query.length < 2) { searchResults.innerHTML = ''; return; }
        searchTimeout = setTimeout(() => {
            const results = products.filter(p => 
                p.name.toLowerCase().includes(query) ||
                p.description.toLowerCase().includes(query) ||
                p.category.toLowerCase().includes(query) ||
                p.scent.toLowerCase().includes(query)
            );
            if (results.length === 0) {
                searchResults.innerHTML = '<div class="no-results">No products found. Try "velvet", "ocean", or "vanilla"</div>';
                return;
            }
            searchResults.innerHTML = results.map(p => `
                <div class="search-result-item" onclick="openProductModal(${p.id}); closeModal('search-modal')">
                    <div class="search-result-image" style="background: url('${p.mainImage}') center/cover;"></div>
                    <div class="search-result-info">
                        <h4>${p.name}</h4>
                        <p>${p.description}</p>
                        <span class="search-result-price">RM${p.price}</span>
                    </div>
                </div>
            `).join('');
        }, 300);
    });
}

// Forms
function initializeForms() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const contactForm = document.getElementById('contact-form');
    const newsletterForms = document.querySelectorAll('.newsletter-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('✓ Login successful! Welcome back!');
            closeModal('account-modal');
            loginForm.reset();
        });
    }
    if (registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const password = document.getElementById('register-password').value;
            const confirm = document.getElementById('register-confirm').value;
            if (password !== confirm) { showToast('⚠ Passwords do not match!'); return; }
            showToast('✓ Account created successfully! Welcome!');
            closeModal('account-modal');
            registerForm.reset();
        });
    }
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('✓ Message sent successfully!');
            contactForm.reset();
        });
    }
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('✓ Subscribed to newsletter!');
            form.reset();
        });
    });
}

// Navigation
function initializeNavigation() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (mobileMenuToggle && navLinks) {
        mobileMenuToggle.addEventListener('click', () => { navLinks.classList.toggle('active'); });
    }
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (navbar) { if (window.scrollY > 50) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled'); }
    });
    const searchBtn = document.getElementById('search-btn');
    const accountBtn = document.getElementById('account-btn');
    const cartBtn = document.getElementById('cart-btn');
    if (searchBtn) searchBtn.addEventListener('click', () => { openModal('search-modal'); setTimeout(() => { const input = document.getElementById('search-input'); if (input) input.focus(); }, 100); });
    if (accountBtn) accountBtn.addEventListener('click', () => openModal('account-modal'));
    if (cartBtn) cartBtn.addEventListener('click', () => openModal('cart-modal'));
    document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', () => { const modal = btn.closest('.modal'); if (modal) closeModal(modal.id); });
    });
    document.querySelectorAll('.modal-overlay').forEach(overlay => {
        overlay.addEventListener('click', () => { const modal = overlay.closest('.modal'); if (modal) closeModal(modal.id); });
    });
    const continueShoppingBtn = document.getElementById('continue-shopping');
    const checkoutBtn = document.getElementById('checkout-btn');
    if (continueShoppingBtn) continueShoppingBtn.addEventListener('click', () => closeModal('cart-modal'));
    if (checkoutBtn) checkoutBtn.addEventListener('click', () => { if (cart.length === 0) { showToast('⚠ Your cart is empty!'); return; } showToast('✓ Proceeding to checkout...'); setTimeout(() => closeModal('cart-modal'), 1000); });
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            btn.classList.add('active');
            const tabId = btn.getAttribute('data-tab');
            const tabContent = document.getElementById(`${tabId}-tab`);
            if (tabContent) tabContent.classList.add('active');
        });
    });
    const qtyPlus = document.getElementById('qty-plus');
    const qtyMinus = document.getElementById('qty-minus');
    const quantityInput = document.getElementById('quantity');
    const addToCartModalBtn = document.getElementById('add-to-cart-modal');
    if (qtyPlus && quantityInput) qtyPlus.addEventListener('click', () => { quantityInput.value = Math.min(parseInt(quantityInput.value) + 1, 10); });
    if (qtyMinus && quantityInput) qtyMinus.addEventListener('click', () => { quantityInput.value = Math.max(parseInt(quantityInput.value) - 1, 1); });
    if (addToCartModalBtn) {
        addToCartModalBtn.addEventListener('click', () => {
            const quantity = parseInt(quantityInput.value) || 1;
            if (currentProduct) { 
                addToCart(currentProduct.id, quantity, currentSize); 
                quantityInput.value = 1; 
                closeModal('product-modal'); 
            }
        });
    }
    // Size option selection is now handled in openProductModal function
    document.querySelectorAll('.privacy-link').forEach(link => { link.addEventListener('click', (e) => { e.preventDefault(); openModal('privacy-modal'); }); });
    document.querySelectorAll('.terms-link').forEach(link => { link.addEventListener('click', (e) => { e.preventDefault(); openModal('terms-modal'); }); });
    document.querySelectorAll('.shipping-link').forEach(link => { link.addEventListener('click', (e) => { e.preventDefault(); openModal('shipping-modal'); }); });
}

// Home Page
function initializeHomePage() {
    const slides = document.querySelectorAll('.slide');
    const sliderDots = document.querySelector('.slider-dots');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    if (slides.length > 0 && sliderDots) {
        let currentSlide = 0;
        slides.forEach((_, index) => {
            const dot = document.createElement('div');
            dot.classList.add('dot');
            if (index === 0) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });
        function updateSlider() {
            slides.forEach((slide, index) => { slide.classList.toggle('active', index === currentSlide); });
            document.querySelectorAll('.dot').forEach((dot, index) => { dot.classList.toggle('active', index === currentSlide); });
        }
        function nextSlide() { currentSlide = (currentSlide + 1) % slides.length; updateSlider(); }
        function prevSlide() { currentSlide = (currentSlide - 1 + slides.length) % slides.length; updateSlider(); }
        function goToSlide(index) { currentSlide = index; updateSlider(); }
        let sliderInterval = setInterval(nextSlide, 5000);
        if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); clearInterval(sliderInterval); sliderInterval = setInterval(nextSlide, 5000); });
        if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); clearInterval(sliderInterval); sliderInterval = setInterval(nextSlide, 5000); });
    }
    renderProducts('best-sellers', products.filter(p => p.isBestSeller).slice(0, 8));
    renderProducts('new-arrivals', products.filter(p => p.isNew).slice(0, 8));
}

// Shop Page
function initializeShopPage() {
    const shopProductsContainer = document.getElementById('shop-products');
    if (!shopProductsContainer) return;
    const filterCheckboxes = document.querySelectorAll('.filter-checkbox input');
    const clearFiltersBtn = document.getElementById('clear-filters');
    const sortSelect = document.getElementById('sort-select');
    const productCount = document.getElementById('product-count');
    function renderShop() {
        const filters = { category: [], price: [], scent: [] };
        filterCheckboxes.forEach(cb => { if (cb.checked) filters[cb.name].push(cb.value); });
        let filtered = products.filter(p => {
            if (filters.category.length > 0 && !filters.category.includes(p.category)) return false;
            if (filters.price.length > 0) {
                const price = p.price;
                const match = filters.price.some(range => {
                    if (range === '0-25') return price <= 25;
                    if (range === '25-50') return price > 25 && price <= 50;
                    if (range === '50-100') return price > 50 && price <= 100;
                    if (range === '100+') return price > 100;
                    return false;
                });
                if (!match) return false;
            }
            if (filters.scent.length > 0 && !filters.scent.includes(p.scent)) return false;
            return true;
        });
        if (sortSelect && sortSelect.value === 'price-low') filtered.sort((a, b) => a.price - b.price);
        else if (sortSelect && sortSelect.value === 'price-high') filtered.sort((a, b) => b.price - a.price);
        else if (sortSelect && sortSelect.value === 'name') filtered.sort((a, b) => a.name.localeCompare(b.name));
        if (productCount) productCount.textContent = filtered.length;
        shopProductsContainer.innerHTML = filtered.map(createProductCard).join('');
    }
    filterCheckboxes.forEach(cb => cb.addEventListener('change', renderShop));
    if (sortSelect) sortSelect.addEventListener('change', renderShop);
    if (clearFiltersBtn) {
        clearFiltersBtn.addEventListener('click', () => {
            filterCheckboxes.forEach(cb => cb.checked = false);
            if (sortSelect) sortSelect.value = 'featured';
            renderShop();
        });
    }
    renderShop();
}

// Checkout functionality
function initializeCheckout() {
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', () => {
            const cart = JSON.parse(localStorage.getItem('mistmeco-cart')) || [];
            if (cart.length > 0) {
                window.location.href = 'checkout.html';
            } else {
                showToast('Your cart is empty');
            }
        });
    }
}

// Main Initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    initializeForms();
    initializeSearch();
    updateCartCount();
    initializeCheckout();
    if (document.getElementById('best-sellers') || document.getElementById('new-arrivals')) { initializeHomePage(); }
    if (document.getElementById('shop-products')) { initializeShopPage(); }
});

// Blog Modal Functions
function openBlogModal(blogId) {
    const modalNumber = blogId.replace('blog', '');
    const modal = document.getElementById(`blog-modal-${modalNumber}`);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeBlogModal(blogId) {
    const modalNumber = blogId.replace('blog', '');
    const modal = document.getElementById(`blog-modal-${modalNumber}`);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// Global Functions
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateCartQuantity = updateCartQuantity;
window.openProductModal = openProductModal;
window.openModal = openModal;
window.closeModal = closeModal;
window.openBlogModal = openBlogModal;
window.closeBlogModal = closeBlogModal;