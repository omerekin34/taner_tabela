document.addEventListener("DOMContentLoaded", async () => {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");

  const loadingState = document.getElementById("loadingState");
  const errorState = document.getElementById("errorState");
  const detailState = document.querySelector(".pdp-grid"); 
  const tabsState = document.querySelector(".pdp-tabs-container");

  if (!productId) {
    showError();
    return;
  }

  try {
    const response = await fetch(`http://localhost:5285/api/urunler/${productId}`);
    if (!response.ok) throw new Error("Ürün bulunamadı!");
    
    const sqlUrun = await response.json(); 

    const product = {
        title: sqlUrun.ad,
        price: sqlUrun.fiyat.toLocaleString('tr-TR', { minimumFractionDigits: 2 }) + " TL",
        category: sqlUrun.kategori || "Genel",
        img: sqlUrun.resimUrl || "https://via.placeholder.com/600x600/e2e8f0/64748b?text=Gorsel+Yok",
        desc: sqlUrun.aciklama,
        stock: sqlUrun.satistaMi
    };

    document.title = `${product.title} - Taner Tabela`;
    document.getElementById("detailTitle").textContent = product.title;
    document.getElementById("detailPrice").textContent = product.price;
    document.getElementById("detailCategory").textContent = product.category;
    document.getElementById("detailSlug").textContent = product.title;
    document.getElementById("mainProductImage").src = product.img;

    const tabDetay = document.getElementById("tab-detay");
    if (tabDetay) {
      tabDetay.innerHTML = `<h3 style="color: #0f172a;">Ürün Hakkında</h3><p>${product.desc || "Açıklama bulunmuyor."}</p>`;
    }

    // 4. BUTON DURUMU
    const addToCartBtn = document.querySelector('.btn-cart');
    if (addToCartBtn) {
        if (product.stock === false) {
            addToCartBtn.disabled = true;
            addToCartBtn.innerHTML = '<i class="fa-solid fa-box-open"></i> Stokta Yok';
            addToCartBtn.style.background = '#94a3b8';
        } else {
            addToCartBtn.disabled = false;
            // EĞER BUTONUN ONCLICK'İ KAYBOLUYORSA BURADA TEKRAR ATAYALIM
            addToCartBtn.setAttribute("onclick", "sayfadanSepeteEkle(event, this)");
        }
    }

    // Yükleniyor animasyonunu gizle, Ürünü Göster
    if (loadingState) loadingState.style.display = "none";
    if (detailState) detailState.style.display = "grid"; 
    if (tabsState) tabsState.style.display = "block";

    // 5. KRİTİK DOKUNUŞ: SAYFA GÖRÜNÜR OLUNCA KİMLİK KONTROLÜNÜ TEKRAR TETİKLE
    // Bu sayede ikonun gri kalma sorunu çözülür
    if (typeof window.checkAuthStatus === 'function') {
        window.checkAuthStatus();
    }
    
  } catch (err) {
    console.error("Veri Çekme Hatası:", err);
    showError();
  }

  function showError() {
    if (loadingState) loadingState.style.display = "none";
    if (detailState) detailState.style.display = "none";
    if (tabsState) tabsState.style.display = "none";
    if (errorState) errorState.style.display = "block";
  }
});