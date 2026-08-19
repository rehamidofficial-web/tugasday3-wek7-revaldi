// 1. Membuat Data Produk (Object)
const daftarProduk = [
  {
    nama: "Laptop ASUS Vivobook",
    kategori: "Laptop",
    harga: 8500000,
    stok: 10,
    infoProduk() {
      console.log(
        `${this.nama} - Kategori: ${this.kategori} | Harga: Rp ${this.harga} | Stok: ${this.stok}`,
      );
    },
  },
  {
    nama: "Smartphone Samsung A54",
    kategori: "Handphone",
    harga: 5999000,
    stok: 15,
    infoProduk() {
      console.log(
        `${this.nama} - Kategori: ${this.kategori} | Harga: Rp ${this.harga} | Stok: ${this.stok}`,
      );
    },
  },
  {
    nama: "Headset Bluetooth Sony",
    kategori: "Aksesoris",
    harga: 1200000,
    stok: 25,
    infoProduk() {
      console.log(
        `${this.nama} - Kategori: ${this.kategori} | Harga: Rp ${this.harga} | Stok: ${this.stok}`,
      );
    },
  },
  {
    nama: "Mouse Wireless Logitech",
    kategori: "Aksesoris",
    harga: 350000,
    stok: 30,
    infoProduk() {
      console.log(
        `${this.nama} - Kategori: ${this.kategori} | Harga: Rp ${this.harga} | Stok: ${this.stok}`,
      );
    },
  },
];

// 2. Iterasi Data (Iterable vs Non-Iterable)
console.log("--- Iterasi Array dengan for...of ---");
for (const produk of daftarProduk) {
  produk.infoProduk();
}

console.log("\n--- Iterasi Object dengan for...in ---");
const produkSatu = daftarProduk[0];
for (const key in produkSatu) {
  if (typeof produkSatu[key] !== "function") {
    console.log(`${key}: ${produkSatu[key]}`);
  }
}

// Array dapat diiterasi menggunakan for...of karena merupakan struktur data iterable yang memiliki method Symbol.iterator, sedangkan Object biasa tidak memiliki method tersebut (non-iterable) sehingga harus menggunakan loop for...in.

// 3. Destructuring
console.log("\n--- Destructuring ---");
const { nama, harga } = daftarProduk[0];
console.log(`Nama Produk Pertama: ${nama}`);
console.log(`Harga Produk Pertama: Rp ${harga}`);

const hargaProduk = daftarProduk.map((p) => p.harga).sort((a, b) => a - b);
const [hargaTermurah, ...sisaHarga] = hargaProduk;
const hargaTermahal = sisaHarga[sisaHarga.length - 1];

console.log(`Harga Termurah: Rp ${hargaTermurah}`);
console.log(`Harga Termahal: Rp ${hargaTermahal}`);

// 4. Spread Operator
console.log("\n--- Spread Operator ---");
const produkPromo = {
  ...daftarProduk[0],
  harga: daftarProduk[0].harga * 0.9,
};

console.log("Produk Promo (Diskon 10%):", produkPromo);
console.log("Produk Asli (Tidak Berubah):", daftarProduk[0]);

const produkBaru = {
  nama: "Keyboard Mechanical",
  kategori: "Aksesoris",
  harga: 850000,
  stok: 12,
  infoProduk() {
    console.log(
      `${this.nama} - Kategori: ${this.kategori} | Harga: Rp ${this.harga} | Stok: ${this.stok}`,
    );
  },
};

const stokBaru = [...daftarProduk, produkBaru];
console.log("Total produk di stokBaru:", stokBaru.length);

// 5. Rest Parameter
console.log("\n--- Rest Parameter ---");
function totalNilaiStok(...produk) {
  return produk.reduce((total, item) => total + item.harga * item.stok, 0);
}

const totalNilai = totalNilaiStok(...daftarProduk);
console.log(`Total Nilai Stok Seluruh Produk: Rp ${totalNilai}`);
