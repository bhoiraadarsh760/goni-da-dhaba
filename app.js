/**
 * GONI DA DHABA - CLIENT LOGIC, INTERACTIVITY & ANIMATION SYSTEM
 * Palaspa Phata, Mumbai-Goa Highway, Panvel
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // ==========================================
  // DISHES DATASET
  // ==========================================
  const menuDishes = [
    {
      id: 'kakori-kebab',
      name: 'Murgh Kakori Kebab',
      category: 'tandoor',
      price: 440,
      isVeg: false,
      isChefPick: true,
      spiceLevel: 2,
      badge: 'Bestseller',
      description: 'Melt-in-mouth chicken skewers delicately spiced with saffron, rose water, and highway royal herbs.'
    },
    {
      id: 'tandoori-chicken',
      name: 'Grilled Tandoori Chicken',
      category: 'tandoor',
      price: 390,
      isVeg: false,
      isChefPick: false,
      spiceLevel: 3,
      badge: 'Charcoal Special',
      description: 'Traditional Punjabi recipe on bone, roasted over natural wood charcoal with smoked mustard oil.'
    },
    {
      id: 'agari-seafood-boil',
      name: 'Agari Seafood Boil',
      category: 'gavran-seafood',
      price: 850,
      isVeg: false,
      isChefPick: true,
      spiceLevel: 4,
      badge: 'Coastal Icon',
      description: 'Feast of mud crab, jumbo prawns & surmai simmered in indigenous kokum and fiery Agari masalas.'
    },
    {
      id: 'gavran-sukka',
      name: 'Gavran Chicken Sukka',
      category: 'gavran-seafood',
      price: 480,
      isVeg: false,
      isChefPick: true,
      spiceLevel: 4,
      badge: 'Village Style',
      description: 'Free-range country chicken slow-roasted in dry coconut, stone-ground black spices & curry leaves.'
    },
    {
      id: 'surmai-rava-fry',
      name: 'Surmai Rava Crispy Fry',
      category: 'gavran-seafood',
      price: 590,
      isVeg: false,
      isChefPick: false,
      spiceLevel: 3,
      badge: 'Fresh Catch',
      description: 'Fresh kingfish steaks marinated in spicy lemon-ginger garlic, coated in crunchy semolina crust.'
    },
    {
      id: 'gdd-highway-handi',
      name: 'GDD Special Highway Handi',
      category: 'punjabi',
      price: 520,
      isVeg: false,
      isChefPick: true,
      spiceLevel: 3,
      badge: 'Founder Secret',
      description: 'Claypot braised chicken in an aromatic golden gravy made of brown onions, whole spices and churned butter.'
    },
    {
      id: 'dal-makhani',
      name: 'Dal Makhani Goni Special',
      category: 'punjabi',
      price: 310,
      isVeg: true,
      isChefPick: true,
      spiceLevel: 1,
      badge: '18hr Slow Simmer',
      description: 'Black urad lentils and kidney beans simmered overnight with fresh tomatoes and homemade butter.'
    },
    {
      id: 'paneer-angara',
      name: 'Paneer Tikka Angara',
      category: 'tandoor',
      price: 360,
      isVeg: true,
      isChefPick: false,
      spiceLevel: 2,
      badge: 'Clay Oven',
      description: 'Soft cottage cheese stuffed with mint cream, threaded with crisp bell peppers and charred red onions.'
    },
    {
      id: 'dum-biryani',
      name: 'Dum Gosht Mutton Biryani',
      category: 'biryani',
      price: 560,
      isVeg: false,
      isChefPick: true,
      spiceLevel: 3,
      badge: 'Clay Handi Dum',
      description: 'Aged long-grain basmati rice layered with succulent highway spiced tender mutton, sealed with wheat dough.'
    },
    {
      id: 'chur-chur-naan',
      name: 'Amritsari Chur-Chur Naan',
      category: 'biryani',
      price: 140,
      isVeg: true,
      isChefPick: false,
      spiceLevel: 1,
      badge: 'Tandoor Hot',
      description: 'Layered flaky clay-oven bread crushed with white country butter, served with pickled highway chillies.'
    },
    {
      id: 'jalebi-rabdi',
      name: 'Hot Jalebi with Creamy Rabdi',
      category: 'dessert',
      price: 240,
      isVeg: true,
      isChefPick: true,
      spiceLevel: 0,
      badge: 'Highway Legend',
      description: 'Fresh crisp spiral saffron jalebis served straight from the kadai with thick, chilled pistachio rabdi.'
    },
    {
      id: 'matka-kulfi',
      name: 'Matka Malai Kulfi',
      category: 'dessert',
      price: 160,
      isVeg: true,
      isChefPick: false,
      spiceLevel: 0,
      badge: 'Chilled Matka',
      description: 'Rich reduced whole milk infused with green cardamom, royal saffron threads and crushed roasted almonds.'
    },
    {
      id: 'butter-chicken',
      name: 'Butter Chicken Highway Makhani',
      category: 'punjabi',
      price: 490,
      isVeg: false,
      isChefPick: false,
      spiceLevel: 2,
      badge: 'Velvety Smooth',
      description: 'Smoky shredded tandoori chicken simmered in sweet-tangy makhani tomato reduction and fresh cream.'
    },
    {
      id: 'bombil-fry',
      name: 'Bombil Crispy Rava Fry',
      category: 'gavran-seafood',
      price: 420,
      isVeg: false,
      isChefPick: false,
      spiceLevel: 3,
      badge: 'Konkan Special',
      description: 'Fresh Bombay duck seasoned with garlic red chili marinade, coated in rava and fried ultra-crisp.'
    },
    {
      id: 'agari-crab',
      name: 'Agari Crab Masala',
      category: 'gavran-seafood',
      price: 680,
      isVeg: false,
      isChefPick: true,
      spiceLevel: 4,
      badge: 'Spice Lovers',
      description: 'Fresh succulent crabs stewed in toasted coconut, coriander and fiery traditional Agari stone masala.'
    }
  ];

  // ==========================================
  // RENDER MENU CARDS & FILTERING (WITH CASCADE ANIMATION)
  // ==========================================
  const dishesGrid = document.getElementById('dishes-grid');
  const categoryTabs = document.querySelectorAll('.menu-tab-btn');
  const searchInput = document.getElementById('menu-search-input');
  const vegOnlyToggle = document.getElementById('veg-only-toggle');
  const chefPickToggle = document.getElementById('chef-pick-toggle');
  const dishCountLabel = document.getElementById('dish-count-label');

  let activeCategory = 'all';
  let searchQuery = '';
  let vegOnly = false;
  let chefPickOnly = false;

  function renderDishes() {
    if (!dishesGrid) return;

    const filtered = menuDishes.filter(dish => {
      // Category match
      if (activeCategory !== 'all' && dish.category !== activeCategory) return false;
      // Veg toggle
      if (vegOnly && !dish.isVeg) return false;
      // Chef pick toggle
      if (chefPickOnly && !dish.isChefPick) return false;
      // Search
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const matchesName = dish.name.toLowerCase().includes(q);
        const matchesDesc = dish.description.toLowerCase().includes(q);
        if (!matchesName && !matchesDesc) return false;
      }
      return true;
    });

    // Update count label
    if (dishCountLabel) {
      dishCountLabel.textContent = `Showing ${filtered.length} of ${menuDishes.length} dishes`;
    }

    if (filtered.length === 0) {
      dishesGrid.innerHTML = `
        <div class="col-span-full py-16 text-center text-stone-500 reveal-init revealed">
          <i data-lucide="utensils" class="w-12 h-12 mx-auto mb-3 text-stone-600"></i>
          <p class="text-base font-semibold text-stone-400">No dishes matched your filters.</p>
          <p class="text-xs text-stone-600 mt-1">Try resetting the search query or dietary filters.</p>
        </div>
      `;
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }

    dishesGrid.innerHTML = filtered.map((dish, index) => {
      // Spice icons
      let spiceHtml = '';
      if (dish.spiceLevel > 0) {
        spiceHtml = `<span title="Spice: ${dish.spiceLevel}/4" class="text-xs">` + '🌶️'.repeat(dish.spiceLevel) + `</span>`;
      }

      const vegDot = dish.isVeg
        ? `<span class="inline-flex items-center justify-center w-4 h-4 rounded border border-emerald-500 p-0.5" title="Pure Veg"><span class="w-2 h-2 rounded-full bg-emerald-500"></span></span>`
        : `<span class="inline-flex items-center justify-center w-4 h-4 rounded border border-red-500 p-0.5" title="Non-Veg"><span class="w-2 h-2 rounded-full bg-red-500"></span></span>`;

      // Staggered cascade entrance delay
      const delay = Math.min(index * 45, 360);

      return `
        <div class="menu-card spotlight-card dish-entering rounded-2xl bg-stone-900/80 border border-stone-800 p-6 flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 hover:-translate-y-2 group shadow-lg" style="animation-delay: ${delay}ms;">
          <div class="space-y-3">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-2">
                ${vegDot}
                <span class="text-[11px] font-bold uppercase tracking-wider text-amber-500/90">${dish.badge}</span>
              </div>
              <div class="flex items-center gap-1.5">
                ${spiceHtml}
              </div>
            </div>

            <div>
              <h3 class="text-lg font-cinzel font-bold text-stone-100 group-hover:text-amber-400 transition-colors">
                ${dish.name}
              </h3>
              <p class="text-xs text-stone-400 leading-relaxed mt-1.5 line-clamp-2">
                ${dish.description}
              </p>
            </div>
          </div>

          <div class="pt-5 mt-4 border-t border-white/5 flex items-center justify-between">
            <div class="flex flex-col">
              <span class="text-[10px] uppercase text-stone-500 font-semibold tracking-wider">Price</span>
              <span class="text-xl font-extrabold text-amber-400 font-cinzel">₹${dish.price}</span>
            </div>

            <button 
              data-dish-id="${dish.id}" 
              class="add-to-cart-btn btn-sheen relative px-4 py-2 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30 hover:bg-amber-500 hover:text-black transition-all flex items-center gap-1.5 active:scale-95 shadow-sm hover:shadow-amber-500/25"
            >
              <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              <span>Add to Tray</span>
            </button>
          </div>
        </div>
      `;
    }).join('');

    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
    }

    // Attach click listeners to "+ Add to Tray" buttons
    attachCartAddListeners();
    // Re-attach card spotlights
    attachCardSpotlights();
  }

  // Category Tab clicks
  categoryTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      categoryTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.cat;
      renderDishes();
    });
  });

  // Search input
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderDishes();
    });
  }

  // Veg toggle
  if (vegOnlyToggle) {
    vegOnlyToggle.addEventListener('change', (e) => {
      vegOnly = e.target.checked;
      renderDishes();
    });
  }

  // Chef pick toggle
  if (chefPickToggle) {
    chefPickToggle.addEventListener('change', (e) => {
      chefPickOnly = e.target.checked;
      renderDishes();
    });
  }

  // ==========================================
  // PRE-ORDER TRAY (CART) LOGIC & FLOATING +1 PARTICLE
  // ==========================================
  let cartItems = {}; // { dishId: quantity }

  const cartDrawer = document.getElementById('cart-drawer');
  const cartDrawerOverlay = document.getElementById('cart-drawer-overlay');
  const cartDrawerBtn = document.getElementById('cart-drawer-btn');
  const closeCartBtn = document.getElementById('close-cart-btn');
  const clearCartBtn = document.getElementById('clear-cart-btn');
  const cartCountBadge = document.getElementById('cart-count-badge');
  const cartItemsContainer = document.getElementById('cart-items-container');
  const cartTotalPrice = document.getElementById('cart-total-price');
  const sendCartWhatsapp = document.getElementById('send-cart-whatsapp');

  function openCartDrawer() {
    if (cartDrawer && cartDrawerOverlay) {
      cartDrawerOverlay.classList.remove('hidden');
      cartDrawer.classList.remove('translate-x-full');
    }
  }

  function closeCartDrawer() {
    if (cartDrawer && cartDrawerOverlay) {
      cartDrawerOverlay.classList.add('hidden');
      cartDrawer.classList.add('translate-x-full');
    }
  }

  if (cartDrawerBtn) cartDrawerBtn.addEventListener('click', openCartDrawer);
  if (closeCartBtn) closeCartBtn.addEventListener('click', closeCartDrawer);
  if (cartDrawerOverlay) cartDrawerOverlay.addEventListener('click', closeCartDrawer);

  // Spawns a floating +1 particle at cursor click location
  function spawnFlyPlusOne(x, y) {
    const particle = document.createElement('div');
    particle.className = 'fly-plus-one';
    particle.textContent = '+1';
    particle.style.left = `${x}px`;
    particle.style.top = `${y}px`;
    document.body.appendChild(particle);
    setTimeout(() => {
      if (particle.parentNode) particle.parentNode.removeChild(particle);
    }, 900);
  }

  function attachCartAddListeners() {
    const addBtns = document.querySelectorAll('.add-to-cart-btn');
    addBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = btn.dataset.dishId;
        cartItems[id] = (cartItems[id] || 0) + 1;
        updateCartUI();

        // Spawn flying +1 particle
        spawnFlyPlusOne(e.clientX, e.clientY);

        // Badge bounce animation
        if (cartCountBadge) {
          cartCountBadge.classList.remove('badge-bounce');
          void cartCountBadge.offsetWidth; // trigger reflow
          cartCountBadge.classList.add('badge-bounce');
        }

        // Visual confirmation on button
        const origText = btn.innerHTML;
        btn.innerHTML = `<span>✓ Added</span>`;
        btn.classList.add('bg-amber-500', 'text-black');
        setTimeout(() => {
          btn.innerHTML = origText;
          btn.classList.remove('bg-amber-500', 'text-black');
          if (typeof lucide !== 'undefined') lucide.createIcons();
        }, 800);
      });
    });
  }

  function updateCartUI() {
    const itemIds = Object.keys(cartItems).filter(id => cartItems[id] > 0);
    const totalCount = itemIds.reduce((sum, id) => sum + cartItems[id], 0);

    // Update count badge in header
    if (cartCountBadge) {
      if (totalCount > 0) {
        cartCountBadge.textContent = totalCount;
        cartCountBadge.classList.remove('hidden');
      } else {
        cartCountBadge.classList.add('hidden');
      }
    }

    // Render cart items inside drawer
    if (itemIds.length === 0) {
      if (cartItemsContainer) {
        cartItemsContainer.innerHTML = `
          <div class="text-center py-12 text-stone-500">
            <i data-lucide="soup" class="w-10 h-10 mx-auto mb-2 text-stone-600"></i>
            <p class="text-xs text-stone-400">Your pre-order tray is currently empty.</p>
            <p class="text-[11px] text-stone-600 mt-1">Browse the menu & add highway specialties!</p>
          </div>
        `;
      }
      if (cartTotalPrice) cartTotalPrice.textContent = '₹0';
      if (typeof lucide !== 'undefined') lucide.createIcons();
      return;
    }

    let calculatedTotal = 0;
    const itemsHtml = itemIds.map(id => {
      const dish = menuDishes.find(d => d.id === id);
      if (!dish) return '';
      const qty = cartItems[id];
      const itemSubtotal = dish.price * qty;
      calculatedTotal += itemSubtotal;

      return `
        <div class="flex items-center justify-between p-3 rounded-xl bg-stone-900 border border-stone-800 text-xs hover:border-amber-500/30 transition-all">
          <div class="max-w-[190px]">
            <p class="font-bold text-stone-200 truncate">${dish.name}</p>
            <p class="text-stone-400 text-[11px]">₹${dish.price} each</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="flex items-center border border-stone-700 rounded-lg bg-stone-950">
              <button class="cart-dec-btn px-2.5 py-1 text-stone-400 hover:text-white transition-colors" data-id="${id}">-</button>
              <span class="px-2 font-bold text-amber-400">${qty}</span>
              <button class="cart-inc-btn px-2.5 py-1 text-stone-400 hover:text-white transition-colors" data-id="${id}">+</button>
            </div>
            <span class="font-bold text-white min-w-[50px] text-right">₹${itemSubtotal}</span>
          </div>
        </div>
      `;
    }).join('');

    if (cartItemsContainer) cartItemsContainer.innerHTML = itemsHtml;
    if (cartTotalPrice) cartTotalPrice.textContent = `₹${calculatedTotal}`;

    // Item counter actions inside drawer
    document.querySelectorAll('.cart-inc-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        cartItems[id] = (cartItems[id] || 0) + 1;
        updateCartUI();
      });
    });

    document.querySelectorAll('.cart-dec-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        if (cartItems[id] > 0) {
          cartItems[id] -= 1;
          if (cartItems[id] === 0) delete cartItems[id];
        }
        updateCartUI();
      });
    });

    if (typeof lucide !== 'undefined') lucide.createIcons();
  }

  if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
      cartItems = {};
      updateCartUI();
    });
  }

  // Pre-Order via WhatsApp
  if (sendCartWhatsapp) {
    sendCartWhatsapp.addEventListener('click', () => {
      const itemIds = Object.keys(cartItems).filter(id => cartItems[id] > 0);
      if (itemIds.length === 0) {
        alert('Please add at least one dish to your pre-order tray.');
        return;
      }

      let summary = '*Goni Da Dhaba - Pre-Order Tray*%0A%0A';
      let total = 0;
      itemIds.forEach((id, idx) => {
        const dish = menuDishes.find(d => d.id === id);
        if (dish) {
          const sub = dish.price * cartItems[id];
          total += sub;
          summary += `${idx + 1}. ${dish.name} x ${cartItems[id]} = ₹${sub}%0A`;
        }
      });
      summary += `%0A*Estimated Total: ₹${total}*%0A%0A_Please let me know table readiness and confirmation._`;

      const whatsappUrl = `https://wa.me/919967984804?text=${summary}`;
      window.open(whatsappUrl, '_blank');
    });
  }

  // Initial render
  renderDishes();

  // ==========================================
  // RESERVATION FORM HANDLING, WHATSAPP & CELEBRATION CONFETTI
  // ==========================================
  const resForm = document.getElementById('reservation-form');
  const resDateInput = document.getElementById('res-date');
  const whatsappDirectBtn = document.getElementById('whatsapp-direct-btn');
  const resSuccessMsg = document.getElementById('res-success-message');

  // Set default reservation date to today
  if (resDateInput) {
    const today = new Date().toISOString().split('T')[0];
    resDateInput.value = today;
    resDateInput.min = today;
  }

  function getReservationDetails() {
    return {
      name: document.getElementById('res-name')?.value || 'Guest',
      phone: document.getElementById('res-phone')?.value || 'Not provided',
      guests: document.getElementById('res-guests')?.value || '4 Guests',
      date: document.getElementById('res-date')?.value || 'Today',
      time: document.getElementById('res-time')?.value || '09:00 PM',
      seating: document.getElementById('res-seating')?.value || 'Open-Air Garden Gazebo',
      notes: document.getElementById('res-notes')?.value || 'None'
    };
  }

  // Celebratory Confetti Particle System
  function launchCelebrationConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ['#f59e0b', '#ef4444', '#fde68a', '#10b981', '#ffffff', '#d97706'];
    const confettiCount = 90;
    const particles = [];

    for (let i = 0; i < confettiCount; i++) {
      particles.push({
        x: canvas.width * 0.5 + (Math.random() - 0.5) * 200,
        y: canvas.height * 0.5 + (Math.random() - 0.5) * 100,
        vx: (Math.random() - 0.5) * 14,
        vy: (Math.random() - 1.2) * 12,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() - 0.5) * 12,
        alpha: 1,
        gravity: 0.35
      });
    }

    let animationFrame;
    function renderConfetti() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let active = false;

      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravity;
        p.rotation += p.rotSpeed;
        p.alpha -= 0.012;

        if (p.alpha > 0) {
          active = true;
          ctx.save();
          ctx.globalAlpha = Math.max(p.alpha, 0);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      });

      if (active) {
        animationFrame = requestAnimationFrame(renderConfetti);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        cancelAnimationFrame(animationFrame);
      }
    }

    renderConfetti();
  }

  if (resForm) {
    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const details = getReservationDetails();

      // Launch celebration confetti animation!
      launchCelebrationConfetti();

      // Show local confirmation banner
      if (resSuccessMsg) {
        resSuccessMsg.innerHTML = `
          <strong>🎉 Table Request Received!</strong><br/>
          Thank you <em>${details.name}</em>! Your table for <strong>${details.guests}</strong> on <strong>${details.date} at ${details.time}</strong> (${details.seating}) has been recorded. We are redirecting you to WhatsApp to confirm with manager Mr. Rakesh.
        `;
        resSuccessMsg.classList.remove('hidden');
      }

      // Trigger WhatsApp redirect with message
      const msg = `*GONI DA DHABA - TABLE RESERVATION*%0A%0A` +
        `👤 *Name:* ${details.name}%0A` +
        `📞 *Phone:* ${details.phone}%0A` +
        `👥 *Party Size:* ${details.guests}%0A` +
        `📅 *Date:* ${details.date}%0A` +
        `⏰ *Time Slot:* ${details.time}%0A` +
        `📍 *Seating:* ${details.seating}%0A` +
        `📝 *Notes:* ${details.notes}%0A%0A` +
        `_Please confirm availability and table reserved._`;

      setTimeout(() => {
        window.open(`https://wa.me/919967984804?text=${msg}`, '_blank');
      }, 1200);
    });
  }

  if (whatsappDirectBtn) {
    whatsappDirectBtn.addEventListener('click', () => {
      const details = getReservationDetails();
      const msg = `*GONI DA DHABA - TABLE BOOKING*%0A%0A` +
        `👤 *Name:* ${details.name}%0A` +
        `👥 *Guests:* ${details.guests}%0A` +
        `📅 *Date:* ${details.date}%0A` +
        `⏰ *Time:* ${details.time}%0A` +
        `🌿 *Seating Preference:* ${details.seating}%0A%0A` +
        `_Hi Goni Da Dhaba team, I want to book a table._`;

      window.open(`https://wa.me/919967984804?text=${msg}`, '_blank');
    });
  }

  // ==========================================
  // PROCEDURAL HIGHWAY AUDIO VIBE & EQUALIZER SYNC
  // ==========================================
  const audioToggleBtn = document.getElementById('audio-toggle-btn');
  const liveMusicEq = document.getElementById('live-music-eq');
  let audioCtx = null;
  let isAudioPlaying = false;
  let masterGain = null;
  let noiseNode = null;
  let droneOscillators = [];

  function initHighwayAudio() {
    if (audioCtx) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContext();

    masterGain = audioCtx.createGain();
    masterGain.gain.setValueAtTime(0, audioCtx.currentTime);
    masterGain.connect(audioCtx.destination);

    // Warm Fire Crackle Noise Generator
    const bufferSize = audioCtx.sampleRate * 2;
    const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const output = noiseBuffer.getChannelData(0);
    let lastOut = 0.0;

    for (let i = 0; i < bufferSize; i++) {
      const white = Math.random() * 2 - 1;
      output[i] = (lastOut + (0.02 * white)) / 1.02;
      lastOut = output[i];
      if (Math.random() < 0.0006) {
        output[i] += (Math.random() * 2 - 1) * 0.8;
      }
    }

    noiseNode = audioCtx.createBufferSource();
    noiseNode.buffer = noiseBuffer;
    noiseNode.loop = true;

    const noiseFilter = audioCtx.createBiquadFilter();
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 850;

    const noiseGain = audioCtx.createGain();
    noiseGain.gain.value = 0.28;

    noiseNode.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(masterGain);
    noiseNode.start();

    // Harmonic Tanpura / Sitar Highway Drone
    const chordFreqs = [146.83, 220.0, 293.66, 440.0];
    droneOscillators = chordFreqs.map((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const oscGain = audioCtx.createGain();
      osc.type = (idx % 2 === 0) ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      oscGain.gain.value = 0.025 / (idx + 1);
      osc.connect(oscGain);
      oscGain.connect(masterGain);
      osc.start();
      return osc;
    });
  }

  function toggleAudio() {
    if (!audioCtx) {
      initHighwayAudio();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    if (!isAudioPlaying) {
      masterGain.gain.setTargetAtTime(0.4, audioCtx.currentTime, 0.5);
      isAudioPlaying = true;
      if (audioToggleBtn) {
        audioToggleBtn.classList.add('bg-amber-500', 'text-black', 'audio-playing');
        audioToggleBtn.title = 'Mute Dhaba Ambiance';
      }
      // Speed up live music visualizer bars
      if (liveMusicEq) {
        liveMusicEq.classList.add('eq-live-active');
      }
    } else {
      masterGain.gain.setTargetAtTime(0, audioCtx.currentTime, 0.3);
      isAudioPlaying = false;
      if (audioToggleBtn) {
        audioToggleBtn.classList.remove('bg-amber-500', 'text-black', 'audio-playing');
        audioToggleBtn.title = 'Play Dhaba Ambiance (Sound)';
      }
      if (liveMusicEq) {
        liveMusicEq.classList.remove('eq-live-active');
      }
    }
  }

  if (audioToggleBtn) {
    audioToggleBtn.addEventListener('click', toggleAudio);
  }

  // ==========================================
  // MOBILE NAVIGATION DRAWER
  // ==========================================
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('hidden');
    });

    // Close on link click
    document.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.add('hidden');
      });
    });
  }

  // ==========================================
  // GLOBAL HIGHWAY SCROLL PROGRESS BAR
  // ==========================================
  const progressBar = document.getElementById('scroll-progress-bar');
  const backToTopBtn = document.getElementById('back-to-top-btn');

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (progressBar) {
      progressBar.style.width = `${scrollPercent}%`;
    }

    // Toggle Back-To-Top button
    if (backToTopBtn) {
      if (scrollTop > 380) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    }
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // ==========================================
  // SCROLL-DRIVEN REVEAL SYSTEM (INTERSECTION OBSERVER)
  // ==========================================
  const revealElements = document.querySelectorAll('.reveal-init, .reveal-left, .reveal-right, .reveal-scale');
  
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      rootMargin: '0px 0px -40px 0px',
      threshold: 0.1
    });

    revealElements.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('revealed'));
  }

  // ==========================================
  // INTERACTIVE STAT COUNTER ODOMETER ANIMATION
  // ==========================================
  const statCounters = document.querySelectorAll('.stat-counter');

  function animateCounter(counterEl) {
    const target = parseFloat(counterEl.dataset.target) || 0;
    const decimals = parseInt(counterEl.dataset.decimals) || 0;
    const prefix = counterEl.dataset.prefix || '';
    const suffix = counterEl.dataset.suffix || '';
    const duration = 1800; // ms
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth easeOutExpo
      const ease = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      const currentVal = target * ease;

      const formattedVal = decimals > 0 ? currentVal.toFixed(decimals) : Math.floor(currentVal);
      counterEl.textContent = `${prefix}${formattedVal}${suffix}`;

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        counterEl.textContent = `${prefix}${target}${suffix}`;
        counterEl.classList.add('counted');
      }
    }

    requestAnimationFrame(update);
  }

  if ('IntersectionObserver' in window && statCounters.length > 0) {
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    statCounters.forEach(counter => counterObserver.observe(counter));
  } else {
    statCounters.forEach(counter => animateCounter(counter));
  }

  // ==========================================
  // STAR RATING CASCADING ILLUMINATION OBSERVER
  // ==========================================
  const cascadingStarContainers = document.querySelectorAll('.star-cascading');

  if ('IntersectionObserver' in window && cascadingStarContainers.length > 0) {
    const starObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('stars-lit');
        }
      });
    }, { threshold: 0.3 });

    cascadingStarContainers.forEach(container => starObserver.observe(container));
  }

  // ==========================================
  // CARD CURSOR SPOTLIGHT TRACKING
  // ==========================================
  function attachCardSpotlights() {
    const cards = document.querySelectorAll('.spotlight-card');
    cards.forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });
  }
  attachCardSpotlights();

  // ==========================================
  // ACTIVE NAVIGATION SPY
  // ==========================================
  const sections = document.querySelectorAll('section[id], div[id="hero-3d-wrap"]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 180;

    sections.forEach(sec => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active-nav');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active-nav');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });

  // ==========================================
  // NAVBAR STYLING ON SCROLL
  // ==========================================
  const mainHeader = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      mainHeader.classList.add('shadow-xl', 'shadow-black/50', 'bg-dhaba-dark/95');
    } else {
      mainHeader.classList.remove('shadow-xl', 'shadow-black/50', 'bg-dhaba-dark/95');
    }
  });

  // ==========================================
  // AMBIENT RISING EMBERS PARTICLES CANVAS (#dhaba-bg-embers)
  // Generates warm highway campfire sparks floating upwards
  // ==========================================
  const emberCanvas = document.getElementById('dhaba-bg-embers');
  if (emberCanvas) {
    const ctx = emberCanvas.getContext('2d');
    let width = emberCanvas.width = window.innerWidth;
    let height = emberCanvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
      width = emberCanvas.width = window.innerWidth;
      height = emberCanvas.height = window.innerHeight;
    });

    const emberCount = Math.min(Math.floor(width / 32), 40);
    const embers = [];

    const emberColors = [
      'rgba(245, 158, 11, ', // Amber
      'rgba(239, 68, 68, ',  // Flame red
      'rgba(253, 230, 138, ',// Light gold
      'rgba(217, 119, 6, '   // Deep amber
    ];

    for (let i = 0; i < emberCount; i++) {
      embers.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.2 + 0.8,
        baseVy: Math.random() * 0.45 + 0.25,
        wobbleSpeed: Math.random() * 0.02 + 0.01,
        wobbleOffset: Math.random() * Math.PI * 2,
        baseAlpha: Math.random() * 0.45 + 0.15,
        colorBase: emberColors[Math.floor(Math.random() * emberColors.length)]
      });
    }

    let time = 0;
    function animateEmbers() {
      ctx.clearRect(0, 0, width, height);
      time += 0.015;

      for (let i = 0; i < emberCount; i++) {
        const e = embers[i];
        e.y -= e.baseVy;
        e.x += Math.sin(time + e.wobbleOffset) * 0.35;

        // Reset if floated out of screen
        if (e.y < -10) {
          e.y = height + 10;
          e.x = Math.random() * width;
        }

        const alpha = e.baseAlpha * (0.6 + Math.sin(time * 2 + e.wobbleOffset) * 0.4);

        // Draw soft glowing ember
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
        ctx.fillStyle = `${e.colorBase}${alpha})`;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 6;
        ctx.fill();
      }

      ctx.shadowBlur = 0;
      requestAnimationFrame(animateEmbers);
    }

    // Only run when tab is visible to preserve battery
    let animationActive = true;
    document.addEventListener('visibilitychange', () => {
      animationActive = !document.hidden;
      if (animationActive) requestAnimationFrame(animateEmbers);
    });

    if (animationActive) {
      animateEmbers();
    }
  }

  // ==========================================
  // HERO SECTION DYNAMIC ANIMATION & INTERACTION SYSTEM
  // ==========================================

  // 1. Dynamic Highway Specialty Text Ticker
  const heroTickerText = document.getElementById('hero-ticker-text');
  if (heroTickerText) {
    const specialties = [
      'Authentic Punjabi Dum Handis',
      'Charcoal Sizzling Murgh Kebabs',
      'Fiery Coastal Agari Seafood',
      'Village-Style Gavran Chicken Sukka',
      'Piping Hot Saffron Jalebi & Rabdi',
      'Soulful Weekend Sufi & Live Music'
    ];
    let specialtyIdx = 0;

    setInterval(() => {
      heroTickerText.classList.remove('ticker-slide-in');
      heroTickerText.classList.add('ticker-slide-out');

      setTimeout(() => {
        specialtyIdx = (specialtyIdx + 1) % specialties.length;
        heroTickerText.textContent = specialties[specialtyIdx];
        heroTickerText.classList.remove('ticker-slide-out');
        heroTickerText.classList.add('ticker-slide-in');
      }, 380);
    }, 3200);
  }

  // 2. Hero 3D Card Interactive Perspective Tilt & Mouse Parallax
  const heroSection = document.getElementById('hero');
  const hero3DCard = document.getElementById('hero-3d-card');
  const heroFloatBadges = document.querySelectorAll('.hero-float-badge');

  if (hero3DCard && heroSection) {
    let isHoveringCard = false;

    hero3DCard.addEventListener('mouseenter', () => {
      isHoveringCard = true;
    });

    hero3DCard.addEventListener('mouseleave', () => {
      isHoveringCard = false;
      hero3DCard.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
    });

    hero3DCard.addEventListener('mousemove', (e) => {
      if (!isHoveringCard) return;
      const rect = hero3DCard.getBoundingClientRect();
      const cardX = e.clientX - rect.left;
      const cardY = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      // Subtle dynamic 3D tilt (-7.5deg to +7.5deg)
      const rotateY = ((cardX - centerX) / centerX) * 7.5;
      const rotateX = -((cardY - centerY) / centerY) * 7.5;

      hero3DCard.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    // Parallax on floating badges with cursor over hero section
    heroSection.addEventListener('mousemove', (e) => {
      const heroRect = heroSection.getBoundingClientRect();
      const nx = ((e.clientX - heroRect.left) / heroRect.width) - 0.5;
      const ny = ((e.clientY - heroRect.top) / heroRect.height) - 0.5;

      heroFloatBadges.forEach((badge, idx) => {
        const factor = (idx + 1) * 14;
        badge.style.transform = `translate(${nx * factor}px, ${ny * factor}px)`;
      });
    }, { passive: true });
  }

});
