// =======================================================
// TÜM SAYFALAR İÇİN ORTAK KİMLİK VE MENÜ YÖNETİM MERKEZİ
// auth.js - Taner Tabela
// =======================================================

/**
 * window.checkAuthStatus: Kimlik Kontrolü ve İkon Güncelleme
 */
window.checkAuthStatus = function() {
    // 1. Tarayıcı hafızasındaki yeni ve eski tüm anahtarları kontrol et
    const aktifKullanici = JSON.parse(localStorage.getItem('aktifKullanici'));
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    
    // 2. HTML'deki profil ikonunu bul
    const profilIkonu = document.getElementById('profilIkonu');
    
    // 3. EĞER GİRİŞ YAPILMIŞSA
    if (profilIkonu && (aktifKullanici || isLoggedIn === 'true')) {
        const isim = aktifKullanici ? aktifKullanici.adSoyad : "Müşteri";
        profilIkonu.href = "siparislerim.html";
        profilIkonu.title = "Hesabım: " + isim;
        
        // İkonu yeşil tikli yapıyoruz
        profilIkonu.innerHTML = '<i class="fa-solid fa-user-check" style="color: #10b981;"></i>';
    } 
    // 4. EĞER GİRİŞ YAPILMAMIŞSA (Veya kullanıcı çıkış yapmışsa)
    else if (profilIkonu) {
        profilIkonu.href = "giris.html";
        profilIkonu.title = "Giriş Yap / Kayıt Ol";
        profilIkonu.innerHTML = '<i class="fa-regular fa-user"></i>';
        profilIkonu.style.color = "inherit"; // Eski haline döndür
    }
};

/**
 * siparislerimeGit: Menüdeki "Siparişlerim" linkine basınca kontrol yapar.
 */
window.siparislerimeGit = function(event) {
    if (event) event.preventDefault();
    const aktifKullanici = JSON.parse(localStorage.getItem('aktifKullanici'));

    if (aktifKullanici) {
        window.location.href = "siparislerim.html";
    } else {
        // İŞTE BURASI: alert() silindi, sadece sessizce giriş sayfasına yönlendiriyor
        window.location.href = "giris.html";
    }
};

// Sayfa ilk yüklendiğinde motoru ateşle
document.addEventListener('DOMContentLoaded', () => {
    window.checkAuthStatus();
});
document.addEventListener('DOMContentLoaded', () => {
    const iletisimFormu = document.getElementById('iletisimFormu');
    const sonucAlani = document.getElementById('iletisimSonucAlani');

    if (iletisimFormu) {
        iletisimFormu.addEventListener('submit', function(event) {
            event.preventDefault();

            const btn = document.getElementById('btnMesajGonder');
            const eskiIcerik = btn.innerHTML;
            
            // Görsel Geri Bildirim
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Gönderiliyor...';
            btn.disabled = true;

            // Formdaki verileri paketle
            // Not: Buradaki isimler EmailJS Template'indeki {{variable}} isimleriyle aynı olmalı!
            const templateParams = {
                fullName: document.getElementById('contactName').value,
                email: document.getElementById('contactEmail').value,
                phone: document.getElementById('contactPhone').value,
                subject: document.getElementById('contactSubject').value,
                message: document.getElementById('contactMessage').value
            };

            // MAİL GÖNDERİMİ
            emailjs.send('service_asd0dju', 'template_hama81n', templateParams)
                .then(function(response) {
                    console.log('BAŞARILI!', response.status, response.text);
                    
                    // Başarı Paneli
                    sonucAlani.style.display = 'block';
                    sonucAlani.style.backgroundColor = '#dcfce7';
                    sonucAlani.style.color = '#166534';
                    sonucAlani.innerHTML = `<strong>Mesajınız Alındı!</strong> En kısa sürede tanertabela@gmail.com üzerinden dönüş yapacağız.`;
                    
                    iletisimFormu.reset();
                }, function(error) {
                    console.log('HATA...', error);
                    alert("Mesaj gönderilemedi, lütfen tekrar deneyin.");
                })
                .finally(() => {
                    btn.innerHTML = eskiIcerik;
                    btn.disabled = false;
                });
        });
    }
});