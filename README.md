# TASKFLOW

TASKFLOW, yazılım ekiplerinin görev oluşturmasına, sorumlu atamasına ve ilerlemeyi takip etmesine yönelik bir REST API'dir. Node.js ve Express ile çalışır. Görevler `data/tasks.json` dosyasında saklanır ve sunucu yeniden başlatıldığında korunur.

## Kurulum ve çalıştırma

1. Node.js 18 veya üzerini ve npm'i kurun.
2. GitHub'dan projeyi **Code → Download ZIP** ile indirip arşivi açın veya repoyu klonlayın. Terminali `package.json` dosyasının bulunduğu klasörde açın.
3. Aşağıdaki komutları sırayla çalıştırın. `npm ci`, Express ve alt bağımlılıklarını kilit dosyasındaki sürümlerle kurar.

```sh
npm ci
npm start
```

Sunucu varsayılan olarak `http://localhost:3000` adresinde çalışır. Postman'da `GET http://localhost:3000/tasks` gönderin. Boş veri dosyasıyla ilk yanıt `200 OK` ve `[]` olur. Sunucuyu terminalde Ctrl+C ile durdurabilirsiniz.

## Postman ile CRUD örnekleri

Aşağıdaki yolları temel adresin sonuna ekleyin. POST ve PATCH için **Body → raw → JSON** seçin. GET ve DELETE için **Body → none** kullanın.

| İşlem | Metot ve yol | Örnek istek gövdesi | Beklenen yanıt |
|---|---|---|---|
| Görev oluşturma | `POST /tasks` | `{"title":"İlk görev","description":"Postman testi","priority":"high","assignee":"Deniz"}` | `201 Created` ve yeni görev |
| Listeleme | `GET /tasks` | Gövdesiz | `200 OK` ve görev dizisi |
| Detay | `GET /tasks/:id` | Gövdesiz | `200 OK` ve tek görev nesnesi |
| Güncelleme | `PATCH /tasks/:id` | `{"status":"completed"}` | `200 OK` ve güncel görev |
| Silme | `DELETE /tasks/:id` | Gövdesiz | `204 No Content` ve boş gövde |

İlk isteğin yanıtındaki `id` değerini kopyalayın. Son üç istekte URL'deki `:id` yerine bu değeri yazın. Güncellemeden sonra durumun `completed` olduğunu ve başlığın korunduğunu kontrol edin. Silme işleminden sonra aynı detay isteği `404` döndürür.

## Görev modeli ve hata yanıtları

Oluşturmada yalnızca `title` zorunludur. Varsayılan açıklama boş metin, sorumlu `null`, öncelik `medium` ve durum `pending` olur. Öncelik `low`, `medium` veya `high` olabilir. Durum `pending`, `in_progress` veya `completed` olabilir. Sunucu `id`, `createdAt` ve `updatedAt` alanlarını yönetir.

Geçersiz gövde, boş başlık veya desteklenmeyen alan değeri `400 Bad Request` döndürür. Bulunamayan görev için örnek yanıt `404 Not Found` ve `{"error":"Görev bulunamadı."}` olur.

[Proje tanıtımı](docs/proje-tanitimi.md) · [Postman test görüntüleri](docs/postman-ekran-goruntuleri/)
