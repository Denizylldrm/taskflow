# TASKFLOW | Görev ve Proje Yönetim Sistemi REST API

## Amaç

Bir yazılım ekibinde “Bu işi kim üstlendi, önceliği nedir ve hangi aşamada?” sorularının yanıtı zamanla değişir. TASKFLOW, bu üç bilgiyi görev başlığı ve açıklamasıyla birlikte tek kayıtta tutar. Projenin kapsamı, ekipteki görevlerin oluşturulmasından tamamlanmasına kadar izlenmesini sağlayan görev yönetim modülüdür.

## Kullanım senaryosu

Ekip sorumlusu, bir sürüm tesliminden önce “Postman testlerini tamamla” başlıklı bir görev açar. Açıklamaya hangi işlemlerin sınanacağını yazar, görevi Deniz'e atar ve önceliğini yüksek olarak belirler. Sistem göreve benzersiz bir kimlik verir ve başlangıç durumunu beklemede olarak kaydeder.

Deniz, görev listesinden ilgili kaydı bulur ve kimliğiyle ayrıntılarını açar. Testlere başladığında durumu devam ediyor olarak günceller. Testler bittiğinde aynı görevin durumunu tamamlandı olarak işaretler. Her iki güncellemede de başlık, sorumlu ve oluşturma zamanı korunur. Ekip isterse tamamlanan görevi listede tutabilir veya silme işlemiyle kaldırabilir.

## Sistem özeti

İstemciler HTTP üzerinden beş işlem yapar. Görev ekleme ve listeleme için `/tasks`, tek bir görevi okuma, güncelleme ve silme için `/tasks/:id` kullanılır. Oluşturma sırasında sunucu UUID biçiminde kimlik ve UTC zaman damgaları üretir. Kısmi güncelleme, istemcinin yalnızca değiştirdiği alanları göndermesine olanak verir. JSON dosyası görevleri uygulama kapatıldığında da saklar.

## Mimari

Uygulamanın giriş noktası `src/server.js` sunucuyu başlatır. `src/app.js` gelen isteği önce logger'a yönlendirir. Logger HTTP metodunu, yolu ve zamanı konsola yazar. Ardından Express JSON gövdesini okur ve isteği ilgili rotaya iletir.

| Katman | Görevi |
|---|---|
| Routes | HTTP metodu ve yolu için çalışacak controller fonksiyonunu seçer. |
| Controllers | İstekten kimliği ve gövdeyi alır, servis sonucunu HTTP durum kodu ve uygun yanıtla iletir. |
| Services | Başlık, öncelik ve durum kurallarını uygular. Kimlik ve zaman damgalarını yönetir. |
| Repositories | Görevleri `data/tasks.json` dosyasından okur ve değişiklikleri dosyaya kaydeder. |

Örneğin bir durum güncellemesinde servis, gönderilen değerin geçerli olduğunu kontrol eder. Repository kaydı günceller ve controller güncel görevi döndürür. Kimlik bulunamazsa istemci açıklayıcı bir hata mesajı ve 404 durum kodu alır. Bu iş bölümü, HTTP davranışı ile veri saklama işlemlerinin bağımsız olarak izlenebilmesini sağlar.
