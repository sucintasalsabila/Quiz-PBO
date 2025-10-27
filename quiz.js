class Karyawan {
    constructor(nama, gaji) {
        this.nama = nama;
        this.gaji = gaji;
    }

    getInformation() {
        console.log(`Nama karyawan: ${this.nama}, dengan gaji Rp${this.gaji}`);
    }

    hitungBonus() {
        console.log(`Bonus karyawan belum ditentukan`);
    }
}

class KaryawanTetap extends Karyawan {
    constructor(nama, gaji) {
        super(nama, gaji);
    }

    hitungBonus() {
        const bonus = this.gaji * 0.10;
        const total = this.gaji + bonus;
        console.log(
            `${this.nama} (Karyawan Tetap) mendapatkan bonus Rp${bonus}, total pendapatan Rp${total}`
        );
    }
}

class KaryawanKontrak extends Karyawan {
    constructor(nama, gaji) {
        super(nama, gaji);
    }

    hitungBonus() {
        const bonus = this.gaji * 0.05;
        const total = this.gaji + bonus;
        console.log(
            `${this.nama} (Karyawan Kontrak) mendapatkan bonus Rp${bonus}, total pendapatan Rp${total}`
        );
    }
}

const budi = new KaryawanTetap("Budi", 8000000);
const sita = new KaryawanKontrak("Sita", 6000000);

console.log[budi.getInformation()];
console.log[budi.hitungBonus()];

console.log[sita.getInformation()];
console.log[sita.hitungBonus()];
