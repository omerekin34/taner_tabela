// =========================================================================
// 0. GLOBAL BİLEŞENLER (COMPONENTS) - TEK MERKEZDEN YÖNETİM
// =========================================================================

function renderTopBar() {
  const topBarContainer = document.getElementById("global-top-bar");
  if (topBarContainer) {
    const items = `
          <div class="ticker-item"><i class="fa-solid fa-truck-fast pulse-icon"></i> AYNI GÜN KARGO & HIZLI TESLİMAT</div>
          <div class="ticker-item"><i class="fa-solid fa-credit-card"></i> TÜM KREDİ KARTLARINA PEŞİN FİYATINA 2 TAKSİT</div>
          <div class="ticker-item"><i class="fa-solid fa-lock"></i> GÜVENLİ ALIŞVERİŞ</div>
          <div class="ticker-item discount-item"><i class="fa-solid fa-fire"></i> Eczane Tabelalarında %20 İndirim Sınırlı Süre!</div>
      `;

    topBarContainer.innerHTML = `
          <div class="top-gradient-bar" style="width: 100%; height: 40px; display: flex; align-items: center; overflow: hidden;">
              <div class="container" style="overflow: hidden; height: 100%; position: relative; display: flex; align-items: center;">
                  <div class="marquee-track">
                      ${items}
                      ${items} </div>
              </div>
          </div>
      `;
  }
}

// =========================================================================
// GİRİŞ YAP & KAYIT OL - BACKEND API SİMÜLASYONU
// =========================================================================
const registerForm = document.getElementById("registerForm");
if (registerForm) {
  registerForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = registerForm.querySelector(".auth-submit-btn");
    const originalBtnText = btn.innerHTML;

    btn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin"></i> Kaydediliyor...';
    btn.disabled = true;

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      registerForm.innerHTML = `
        <div style="text-align: center; padding: 20px 0;">
            <i class="fa-solid fa-circle-check" style="font-size: 3rem; color: #22c55e; margin-bottom: 15px;"></i>
            <h3 style="color: #0f172a; margin-bottom: 10px;">Aramıza Hoş Geldiniz!</h3>
            <p style="color: #64748b;">Hesabınız başarıyla oluşturuldu. Şimdi giriş yapabilirsiniz.</p>
            <button onclick="switchAuthTab('login')" class="auth-submit-btn" style="margin-top: 20px;">Giriş Yap'a Geç</button>
        </div>
      `;
    } catch (error) {
      console.error("Kayıt Hatası:", error);
      alert("Sunucuya ulaşılamadı.");
      btn.innerHTML = originalBtnText;
      btn.disabled = false;
    }
  });
}

const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const btn = loginForm.querySelector(".auth-submit-btn");
    const originalBtnText = btn.innerHTML;

    btn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin"></i> Giriş Yapılıyor...';
    btn.disabled = true;

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));
      localStorage.setItem("userToken", "aktif_kullanici_bileti_123");
      localStorage.setItem("isLoggedIn", "true");

      loginForm.innerHTML = `
        <div style="text-align: center; padding: 20px 0;">
            <i class="fa-solid fa-unlock-keyhole" style="font-size: 3rem; color: #3b82f6; margin-bottom: 15px;"></i>
            <h3 style="color: #0f172a; margin-bottom: 10px;">Giriş Başarılı!</h3>
            <p style="color: #64748b;">Yönlendiriliyorsunuz...</p>
        </div>
      `;

      setTimeout(() => {
        window.location.href = "siparislerim.html";
      }, 1500);
    } catch (error) {
      alert("Kullanıcı adı veya şifre hatalı!");
      btn.innerHTML = originalBtnText;
      btn.disabled = false;
    }
  });
}

window.switchAuthTab = function (tabName) {
  const tabs = document.querySelectorAll(".auth-tab");
  const forms = document.querySelectorAll(".auth-form");

  if (!tabs.length || !forms.length) return;

  tabs.forEach((tab) => tab.classList.remove("active"));
  forms.forEach((form) => form.classList.remove("active-form"));

  if (tabName === "login") {
    tabs[0].classList.add("active");
    document.getElementById("loginForm").classList.add("active-form");
  } else if (tabName === "register") {
    tabs[1].classList.add("active");
    document.getElementById("registerForm").classList.add("active-form");
  }
};

document.addEventListener("DOMContentLoaded", () => {
  renderTopBar();
});

// =========================================================================
// 🚀 CANLI ARAMA MOTORU (ARTIK %100 C# SQL BAĞLANTILI)
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  const searchInput = document.getElementById("globalSearchInput");
  const searchDropdown = document.getElementById("liveSearchResults");

  if (searchInput && searchDropdown) {
    searchInput.addEventListener("input", async (e) => {
      const query = e.target.value.toLowerCase().trim();

      if (query.length === 0) {
        searchDropdown.style.display = "none";
        return;
      }

      try {
        // SQL'den verileri anlık olarak getir!
        const response = await fetch("http://localhost:5285/api/urunler");
        const sqlUrunler = await response.json();

        // C#'tan gelen listede filtreleme yap
        const filteredProducts = sqlUrunler.filter(
          (urun) =>
            urun.ad.toLowerCase().includes(query) ||
            (urun.kategori && urun.kategori.toLowerCase().includes(query)),
        );

        searchDropdown.innerHTML = "";
        searchDropdown.style.display = "block";

        if (filteredProducts.length > 0) {
          filteredProducts.forEach((prod) => {
            const formatliFiyat =
              prod.fiyat.toLocaleString("tr-TR", { minimumFractionDigits: 2 }) +
              " TL";
            // href kısmına SQL'in verdiği GERÇEK SAYISAL ID yazılıyor!
            const itemHTML = `
              <a href="urun.html?id=${prod.id}" class="live-search-item">
                  <img src="${prod.resimUrl || "img/placeholder.jpg"}" alt="${prod.ad}" class="live-search-img">
                  <div class="live-search-info">
                      <h5>${prod.ad}</h5>
                      <p>${formatliFiyat}</p>
                  </div>
              </a>
            `;
            searchDropdown.innerHTML += itemHTML;
          });
        } else {
          searchDropdown.innerHTML = `<div style="padding:15px; text-align:center; color:#64748b;">Sonuç bulunamadı.</div>`;
        }
      } catch (error) {
        console.error("Arama Motoru SQL'e bağlanamadı!", error);
      }
    });

    document.addEventListener("click", (e) => {
      if (
        !searchInput.contains(e.target) &&
        !searchDropdown.contains(e.target)
      ) {
        searchDropdown.style.display = "none";
      }
    });
  }
});

// =========================================================================
// MODALLAR, MENÜLER VE SLIDER'LAR
// =========================================================================
const openModalBtn = document.getElementById("openLoginBtn");
const loginModal = document.getElementById("loginModal");
const closeModalBtn = document.querySelector(".close-btn");

if (openModalBtn && loginModal) {
  openModalBtn.addEventListener("click", () =>
    loginModal.classList.add("active"),
  );
  if (closeModalBtn)
    closeModalBtn.addEventListener("click", () =>
      loginModal.classList.remove("active"),
    );
  window.addEventListener("click", (e) => {
    if (e.target === loginModal) loginModal.classList.remove("active");
  });
}

const mobileMenuBtn = document.getElementById("mobileMenuBtn");
const mobileDropdown = document.getElementById("mobileDropdown");
if (mobileMenuBtn && mobileDropdown) {
  mobileMenuBtn.addEventListener("click", () => {
    mobileDropdown.classList.toggle("active");
    const icon = mobileMenuBtn.querySelector("i");
    if (icon) {
      if (mobileDropdown.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
      } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
      }
    }
  });
}

function initModernSlider(
  trackId,
  prevBtnId,
  nextBtnId,
  cardClass,
  containerClass,
) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);
  if (!track || !prevBtn || !nextBtn) return;

  let index = 0;
  function updateSlider() {
    const cards = document.querySelectorAll(`#${trackId} .${cardClass}`);
    if (cards.length === 0) return;
    const cardWidth = cards[0].offsetWidth;
    const moveAmount = cardWidth + 20;
    const containerWidth = document.querySelector(
      `.${containerClass}`,
    ).offsetWidth;
    const maxScroll = track.scrollWidth - containerWidth;
    let targetScroll = index * moveAmount;
    if (targetScroll > maxScroll) targetScroll = maxScroll;
    track.style.transform = `translateX(-${targetScroll}px)`;
  }

  nextBtn.addEventListener("click", () => {
    const cards = document.querySelectorAll(`#${trackId} .${cardClass}`);
    if (cards.length === 0) return;
    const cardWidth = cards[0].offsetWidth;
    const moveAmount = cardWidth + 20;
    const containerWidth = document.querySelector(
      `.${containerClass}`,
    ).offsetWidth;
    const maxScroll = track.scrollWidth - containerWidth;
    if (index * moveAmount < maxScroll) {
      index++;
      updateSlider();
    }
  });

  prevBtn.addEventListener("click", () => {
    if (index > 0) {
      index--;
      updateSlider();
    }
  });

  window.addEventListener("resize", () => {
    index = 0;
    updateSlider();
  });
}

initModernSlider(
  "categoryTrack",
  "prevCategory",
  "nextCategory",
  "category-card-modern",
  "category-slider-container",
);
initModernSlider(
  "productTrack",
  "prevProduct",
  "nextProduct",
  "product-card-modern",
  "product-slider-container",
);
initModernSlider(
  "videoTrack",
  "prevVideo",
  "nextVideo",
  "video-card",
  "video-slider-container",
);

function addSwipeSupport(trackId, prevBtnId, nextBtnId) {
  const track = document.getElementById(trackId);
  const prevBtn = document.getElementById(prevBtnId);
  const nextBtn = document.getElementById(nextBtnId);
  if (!track || !prevBtn || !nextBtn) return;
  let startX = 0,
    endX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      startX = e.touches[0].clientX;
    },
    { passive: true },
  );
  track.addEventListener(
    "touchmove",
    (e) => {
      endX = e.touches[0].clientX;
    },
    { passive: true },
  );
  track.addEventListener("touchend", () => {
    if (startX > 0 && endX > 0) {
      const diff = startX - endX;
      if (diff > 50) nextBtn.click();
      else if (diff < -50) prevBtn.click();
    }
    startX = 0;
    endX = 0;
  });
}
addSwipeSupport("categoryTrack", "prevCategory", "nextCategory");
addSwipeSupport("productTrack", "prevProduct", "nextProduct");
addSwipeSupport("videoTrack", "prevVideo", "nextVideo");

// =========================================================================
// 🚀 KATEGORİ AKILLI AÇILIR (SQL VERİTABANI BAĞLANTILI)
// =========================================================================
let categoryProductsData = { eczane: [], neon: [], dis: [], default: [] };

async function vitriniSQLdenYukle() {
  try {
    const response = await fetch("http://localhost:5285/api/urunler");
    const sqlUrunler = await response.json();
    categoryProductsData = { eczane: [], neon: [], dis: [], default: [] };

    sqlUrunler.forEach((urun) => {
      const formatliFiyat =
        urun.fiyat.toLocaleString("tr-TR", { minimumFractionDigits: 2 }) +
        " TL";
      const yeniUrun = {
        id: urun.id,
        title: urun.ad,
        price: formatliFiyat,
        badge: urun.satistaMi ? "Yeni" : "Tükendi",
        badgeType: urun.satistaMi ? "yeni" : "tukendi",
        img: urun.resimUrl || "img/placeholder.jpg",
        desc: urun.aciklama,
      };

      const kat = urun.kategori ? urun.kategori.toLowerCase() : "";
      if (kat.includes("eczane")) categoryProductsData.eczane.push(yeniUrun);
      else if (kat.includes("neon")) categoryProductsData.neon.push(yeniUrun);
      else if (kat.includes("diş") || kat.includes("dis"))
        categoryProductsData.dis.push(yeniUrun);
      else categoryProductsData.default.push(yeniUrun);
    });
  } catch (error) {
    console.error("Vitrin SQL hatası", error);
  }
}
document.addEventListener("DOMContentLoaded", vitriniSQLdenYukle);

const categoryLinks = document.querySelectorAll(".category-card-modern");
const expandedArea = document.getElementById("expandedCategoryArea");
const expandedGrid = document.getElementById("expandedGrid");
const expandedTitle = document.getElementById("expandedTitle");
const closeExpandedBtn = document.getElementById("closeExpandedBtn");

if (categoryLinks && expandedArea && expandedGrid) {
  categoryLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const categoryId = this.getAttribute("data-category");
      const categoryName = this.querySelector("h4").innerText;
      const products =
        categoryProductsData[categoryId] || categoryProductsData["default"];

      let htmlContent = "";
      products.forEach((prod) => {
        // Yeni rozeti sağ üste sabitliyoruz
        let badgeHtml = prod.badge
          ? `<span class="grid-badge ${prod.badgeType}" style="position: absolute; top: 10px; right: 10px; z-index: 5;">${prod.badge}</span>`
          : "";

        // ==========================================
        // SİHİRLİ DOKUNUŞ: FAVORİ KONTROLÜ
        // ==========================================
        let favoriler = JSON.parse(localStorage.getItem("favoriler")) || [];
        const isFavori = favoriler.some((item) => item.id == prod.id);
        const ikonClass = isFavori
          ? "fa-solid fa-heart"
          : "fa-regular fa-heart";
        const butonClass = isFavori ? "fav-btn active" : "fav-btn";

        htmlContent += `
        <div class="grid-product-card" style="position: relative; display: block; overflow: hidden;">
          
          <button class="${butonClass}" style="position: absolute; top: 10px; left: 10px; z-index: 10;" onclick="toggleFavori(event, '${prod.id}', '${prod.title}', '${prod.rawPrice || prod.price}', '${prod.img}')">
              <i class="${ikonClass}"></i>
          </button>

          ${badgeHtml}
          
          <a href="urun.html?id=${prod.id}" style="text-decoration: none; color: inherit; display: block;">
            <div class="grid-img-area">
               <img src="${prod.img}" alt="${prod.title}" style="width:100%; height:100%; object-fit:cover;">
            </div>
            <div class="grid-info-area">
              <h4>${prod.title}</h4>
              <div class="grid-price">${prod.price}</div>
            </div>
          </a>
        </div>`;
      });

      expandedTitle.innerText = `${categoryName} Ürünleri`;
      expandedGrid.innerHTML = htmlContent;
      expandedArea.classList.add("active");
      setTimeout(() => {
        expandedArea.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }, 100);
    });
  });

  if (closeExpandedBtn) {
    closeExpandedBtn.addEventListener("click", () =>
      expandedArea.classList.remove("active"),
    );
  }
}
// =========================================================================
// ÜRÜN DETAY SAYFASI (PDP) İŞLEMLERİ
// =========================================================================
function changeImage(element) {
  const mainImage = document.getElementById("mainProductImage");
  const thumbs = document.querySelectorAll(".thumb");
  mainImage.src = element.src;
  thumbs.forEach((t) => t.classList.remove("active"));
  element.classList.add("active");
}
function increaseQty() {
  const input = document.getElementById("qtyInput");
  if (input) input.value = parseInt(input.value) + 1;
}
function decreaseQty() {
  const input = document.getElementById("qtyInput");
  if (input && parseInt(input.value) > 1)
    input.value = parseInt(input.value) - 1;
}
function openTab(evt, tabName) {
  const tabContents = document.querySelectorAll(".pdp-tab-content");
  const tabBtns = document.querySelectorAll(".tab-btn");
  tabContents.forEach((content) => content.classList.remove("active"));
  tabBtns.forEach((btn) => btn.classList.remove("active"));
  document.getElementById(tabName).classList.add("active");
  evt.currentTarget.classList.add("active");
}

// =========================================================================
// DİĞER FONKSİYONLAR (Kargo, İletişim, Sepet)
// =========================================================================

const iletisimFormu = document.getElementById("iletisimFormu");
if (iletisimFormu) {
  iletisimFormu.addEventListener("submit", async function (e) {
    e.preventDefault();
    const btn = document.getElementById("btnMesajGonder");
    const sonucAlani = document.getElementById("iletisimSonucAlani");
    const orjinalText = btn.innerHTML;
    btn.innerHTML =
      '<i class="fa-solid fa-spinner fa-spin"></i> GÖNDERİLİYOR...';
    btn.disabled = true;

    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      iletisimFormu.reset();
      iletisimFormu.style.display = "none";
      sonucAlani.style.display = "block";
      sonucAlani.style.background = "#dcfce7";
      sonucAlani.style.border = "1px solid #22c55e";
      sonucAlani.style.color = "#166534";
      sonucAlani.innerHTML = `
          <i class="fa-solid fa-circle-check" style="font-size: 3rem; margin-bottom: 15px; color: #22c55e;"></i>
          <h3 style="font-family: var(--font-title); margin-bottom: 10px;">Mesajınız Başarıyla İletildi!</h3>
          <p>Mesajınız destek ekibimize ulaşmıştır.</p>
          <button onclick="location.reload()" style="margin-top: 15px; padding: 8px 20px; background: white; border: 1px solid #166534; color: #166534; border-radius: 5px; cursor: pointer;">Yeni Mesaj Gönder</button>
      `;
    } catch (error) {
      alert("Sunucu hatası!");
      btn.innerHTML = orjinalText;
      btn.disabled = false;
    }
  });
}

window.siparislerimeGit = function (event) {
  if (event) event.preventDefault();
  if (localStorage.getItem("isLoggedIn") === "true") {
    window.location.href = "siparislerim.html";
  } else {
    const loginModal = document.getElementById("loginModal");
    if (loginModal) {
      loginModal.classList.add("active");
      if (typeof switchAuthTab === "function") switchAuthTab("login");
    } else {
      window.location.href = "index.html?login=true";
    }
  }
};

document.addEventListener("DOMContentLoaded", () => {
  if (typeof renderCart === "function") renderCart();
  const urlParams = new URLSearchParams(window.location.search);
  if (urlParams.get("login") === "true") {
    const loginModal = document.getElementById("loginModal");
    if (loginModal) loginModal.classList.add("active");
    window.history.replaceState({}, document.title, window.location.pathname);
  }
});

window.openCart = function () {
  document.getElementById("cartOverlay").classList.add("active");
  document.getElementById("cartPanel").classList.add("active");
  renderCart();
};

window.closeCart = function () {
  document.getElementById("cartOverlay").classList.remove("active");
  document.getElementById("cartPanel").classList.remove("active");
};

document.addEventListener("click", (e) => {
  if (e.target.id === "cartOverlay") closeCart();
});

window.renderCart = function () {
  let cart = JSON.parse(localStorage.getItem("myCart")) || [];
  const navCount = document.getElementById("navCartCount");
  const container = document.getElementById("cartItemsList");
  const countSpan = document.getElementById("cartItemCount");
  const totalSpan = document.getElementById("cartTotalPrice");

  let total = 0;
  let totalItems = 0;

  if (cart.length === 0) {
    if (container)
      container.innerHTML = `
        <div style="text-align:center; padding-top:40px; color:#94a3b8;">
            <i class="fa-solid fa-cart-arrow-down" style="font-size:3rem; margin-bottom:15px;"></i>
            <p>Sepetiniz şu an boş.</p>
        </div>`;
    if (countSpan) countSpan.innerText = "0";
    if (totalSpan) totalSpan.innerText = "0,00 TL";
    if (navCount) navCount.innerText = "0";
    return;
  }

  let html = "";
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    totalItems += item.qty;
    html += `
        <div class="cart-item">
            <img src="${item.image}" alt="Ürün" onerror="this.src='https://via.placeholder.com/70'">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <div class="cart-item-price">${item.price.toLocaleString("tr-TR")} TL</div>
                <div class="cart-item-qty">
                    <button class="qty-btn" onclick="updateQty(${index}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="updateQty(${index}, 1)">+</button>
                </div>
            </div>
            <button class="remove-item-btn" onclick="removeFromCart(${index})"><i class="fa-regular fa-trash-can"></i></button>
        </div>
        `;
  });

  if (container) container.innerHTML = html;
  if (countSpan) countSpan.innerText = totalItems;
  if (totalSpan) totalSpan.innerText = total.toLocaleString("tr-TR") + ",00 TL";
  if (navCount) navCount.innerText = totalItems;
};

window.updateQty = function (index, change) {
  let cart = JSON.parse(localStorage.getItem("myCart")) || [];
  cart[index].qty += change;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  localStorage.setItem("myCart", JSON.stringify(cart));
  renderCart();
};

window.removeFromCart = function (index) {
  let cart = JSON.parse(localStorage.getItem("myCart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("myCart", JSON.stringify(cart));
  renderCart();
};

// ==========================================
// KESİN ÇÖZÜM MOTORU (index.mjs)
// ==========================================

// 1. AŞAMA: EKRANA ÇİZME (RESSAM)
window.sepetiEkranaCiz = function () {
  console.log("Ressam çalıştı: Ekrana çiziliyor...");
  const sepet = JSON.parse(localStorage.getItem("sepet")) || [];

  // Sağ üstteki sayacı hemen güncelle
  let toplamAdet = 0;
  let genelToplam = 0;

  sepet.forEach((urun) => {
    toplamAdet += parseInt(urun.adet);
    genelToplam += (parseFloat(urun.fiyat) || 0) * parseInt(urun.adet);
  });

  const navBadge = document.getElementById("navCartCount");
  if (navBadge) navBadge.innerText = toplamAdet;

  // Sağdaki sepet paneli sayfada var mı kontrol et
  const cartList = document.getElementById("cartItemsList");
  if (!cartList) return;

  // Sepet boşsa
  if (sepet.length === 0) {
    cartList.innerHTML = `<div style="padding: 40px 20px; text-align: center; color: #94a3b8;">Sepetiniz boş.</div>`;
    document.getElementById("cartTotalPrice").innerText = "0,00 TL";
    document.getElementById("cartItemCount").innerText = "0";
    return;
  }

  // Sepet doluysa listeyi oluştur
  let htmlContent = "";
  sepet.forEach((urun, index) => {
    const fiyat = parseFloat(urun.fiyat) || 0;
    htmlContent += `
        <div style="display: flex; gap: 15px; margin-bottom: 15px; border-bottom: 1px solid #e2e8f0; padding-bottom: 15px; align-items: center;">
            <img src="${urun.gorsel}" style="width: 70px; height: 70px; object-fit: cover; border-radius: 8px;">
            <div style="flex: 1;">
                <h4 style="margin: 0 0 5px 0; font-size: 0.95rem;">${urun.ad}</h4>
                <div style="color: #f97316; font-weight: 700; font-size: 1.1rem;">${fiyat.toLocaleString("tr-TR", { minimumFractionDigits: 2 })} TL</div>
                <div style="font-size: 0.85rem; color: #64748b;">Adet: <strong>${urun.adet}</strong></div>
            </div>
            <button onclick="sepettenUrunSil(${index})" style="background: #fee2e2; border: none; color: #ef4444; width: 35px; height: 35px; border-radius: 8px; cursor: pointer;">
                <i class="fa-solid fa-trash-can"></i>
            </button>
        </div>`;
  });

  // Hazırlanan listeyi HTML'e bas
  cartList.innerHTML = htmlContent;
  document.getElementById("cartTotalPrice").innerText =
    genelToplam.toLocaleString("tr-TR", { minimumFractionDigits: 2 }) + " TL";
  document.getElementById("cartItemCount").innerText = toplamAdet;
};

// 2. AŞAMA: HAFIZAYA EKLEME (AŞÇI)
window.addToCart = function (id, name, price, image, quantity) {
  console.log("Aşçı çalıştı: Ürün hafızaya ekleniyor...", name);
  let sepet = JSON.parse(localStorage.getItem("sepet")) || [];

  let urunIndex = sepet.findIndex((item) => item.id === id);
  if (urunIndex > -1) {
    sepet[urunIndex].adet += parseInt(quantity);
  } else {
    sepet.push({
      id: id,
      ad: name,
      fiyat: parseFloat(price),
      gorsel: image,
      adet: parseInt(quantity),
    });
  }

  localStorage.setItem("sepet", JSON.stringify(sepet));
  window.sepetiEkranaCiz(); // Eklemeyi bitirir bitirmez çizmeyi başlat
};

// 3. AŞAMA: SAYFADAN BİLGİ ALMA (GARSON)
window.sayfadanSepeteEkle = function (event, btnElement) {
  if (event) event.preventDefault();

  // Güvenlik: Kullanıcı giriş yapmış mı?
  if (!localStorage.getItem("aktifKullanici")) {
    alert("Ürünleri sepete ekleyebilmek için lütfen giriş yapınız.");
    window.location.href = "giris.html";
    return;
  }

  try {
    const ad = document.getElementById("detailTitle").innerText;
    const fiyatMetni = document.getElementById("detailPrice").innerText;
    const gorsel = document.getElementById("mainProductImage").src;
    const adet = document.getElementById("qtyInput").value;

    // Fiyat temizliği (sadece sayı ve nokta kalacak)
    const temizFiyat = parseFloat(
      fiyatMetni
        .replace(/[^\d,.-]/g, "")
        .replace(/\./g, "")
        .replace(",", "."),
    );
    const id =
      new URLSearchParams(window.location.search).get("id") || "urun_test";

    // Aşçıyı çağır ve ürünleri ver
    window.addToCart(id, ad, temizFiyat, gorsel, adet);

    // Butonu yeşile çevir
    if (btnElement) {
      const eskiYazi = btnElement.innerHTML;
      btnElement.innerHTML = '<i class="fa-solid fa-check"></i> Eklendi!';
      btnElement.style.backgroundColor = "#10b981";
      setTimeout(() => {
        btnElement.innerHTML = eskiYazi;
        btnElement.style.backgroundColor = "";
      }, 2000);
    }
  } catch (error) {
    console.error("Hata oluştu:", error);
  }
};

// 4. AŞAMA: SİLME İŞLEMİ (ÇÖPÇÜ)
window.sepettenUrunSil = function (index) {
  let sepet = JSON.parse(localStorage.getItem("sepet")) || [];
  sepet.splice(index, 1);
  localStorage.setItem("sepet", JSON.stringify(sepet));
  window.sepetiEkranaCiz();
};

// Sayfa yüklendiğinde hafızadaki sepeti otomatik çiz
document.addEventListener("DOMContentLoaded", () => {
  // Küçük bir gecikme ekliyoruz ki HTML elemanları tam yüklensin
  setTimeout(() => {
    window.sepetiEkranaCiz();
  }, 100);
});
// ==========================================
// 6. SEPET PENCERESİNİ AÇMA VE KAPATMA (KAYIP ANAHTAR)
// ==========================================
window.openCart = function () {
  const overlay = document.getElementById("cartOverlay");
  const panel = document.getElementById("cartPanel");

  // Sepet panelini görünür yap (.active class'ı ile)
  if (overlay) overlay.classList.add("active");
  if (panel) panel.classList.add("active");

  // Sepet her açıldığında ürünleri taze taze ekrana çiz
  if (typeof window.sepetiEkranaCiz === "function") {
    window.sepetiEkranaCiz();
  }
};

window.closeCart = function () {
  const overlay = document.getElementById("cartOverlay");
  const panel = document.getElementById("cartPanel");

  // Sepet panelini gizle
  if (overlay) overlay.classList.remove("active");
  if (panel) panel.classList.remove("active");
};

// Siyah arka plana (overlay) tıklayınca da sepet kapansın
document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("cartOverlay");
  if (overlay) {
    overlay.addEventListener("click", window.closeCart);
  }
});
// ==========================================
// 7. SİPARİŞİ TAMAMLA VE ÖDEMEYE GEÇİŞ
// ==========================================
window.siparisiTamamla = function () {
  // 1. Sepeti kontrol et
  const sepet = JSON.parse(localStorage.getItem("sepet")) || [];

  if (sepet.length === 0) {
    alert(
      "Sepetiniz şu an boş. Ödeme adımına geçmek için lütfen ürün ekleyin.",
    );
    return; // Sepet boşsa durdur
  }

  // 2. Kullanıcı giriş yapmış mı? (Ekstra Güvenlik)
  const aktifKullanici = JSON.parse(localStorage.getItem("aktifKullanici"));

  if (!aktifKullanici) {
    alert("Siparişi tamamlamak için lütfen önce giriş yapınız.");
    window.location.href = "giris.html";
    return; // Giriş yoksa durdur
  }

  // 3. Her şey kusursuzsa ödeme sayfasına uçur!
  window.location.href = "odeme.html";
};
// ==========================================
// FAVORİLER SİSTEMİ MOTORU
// ==========================================
window.toggleFavori = function (event, id, ad, fiyat, gorsel) {
  event.preventDefault(); // Sayfa yenilenmesini engelle
  event.stopPropagation(); // Kalbe basınca ürün detayına gitmeyi engelle

  // Güvenlik: Giriş yapılmış mı?
  const aktifKullanici = JSON.parse(localStorage.getItem("aktifKullanici"));
  if (!aktifKullanici) {
    alert("Ürünleri favorilere eklemek için lütfen giriş yapınız.");
    return (window.location.href = "giris.html");
  }

  let favoriler = JSON.parse(localStorage.getItem("favoriler")) || [];
  const index = favoriler.findIndex((item) => item.id === id);

  const btn = event.currentTarget;
  const ikon = btn.querySelector("i");

  if (index > -1) {
    // Ürün ZATEN FAVORİLERDE, o zaman listeden çıkart
    favoriler.splice(index, 1);
    ikon.classList.remove("fa-solid"); // İçi dolu kalbi sil
    ikon.classList.add("fa-regular"); // İçi boş kalbi koy
    btn.classList.remove("active");
  } else {
    // Ürün FAVORİLERDE YOK, listeye ekle
    favoriler.push({ id, ad, fiyat, gorsel });
    ikon.classList.remove("fa-regular"); // İçi boş kalbi sil
    ikon.classList.add("fa-solid"); // İçi dolu kalbi koy
    btn.classList.add("active");
  }

  // Yeni listeyi hafızaya kaydet
  localStorage.setItem("favoriler", JSON.stringify(favoriler));

  // Eğer kullanıcı o an "Siparişlerim" sayfasındaysa, ekranı anında güncelle
  if (typeof window.favorileriEkranaCiz === "function") {
    window.favorileriEkranaCiz();
  }
};
