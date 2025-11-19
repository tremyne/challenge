/**
 * Fungsi pembantu untuk membalik angka.
 * Dibuat untuk mematuhi batasan: tidak boleh pakai .split().reverse().join()
 * * @param {number} num Angka yang akan dibalik.
 * @returns {number} Angka yang sudah dibalik.
 */
function reverseNumber(num) {
    // Ubah angka menjadi string untuk diiterasi
    const s = num.toString();
    let reversedStr = "";
    
    // Loop dari karakter terakhir ke pertama untuk membangun string terbalik
    for (let i = s.length - 1; i >= 0; i--) {
        reversedStr += s[i];
    }
    
    // Ubah kembali string terbalik menjadi angka
    // parseInt secara otomatis menangani "leading zero" (cth: "031" menjadi 31)
    return parseInt(reversedStr);
}

/**
 * Fungsi utama untuk menyelesaikan tantangan "The Mirror Equation".
 * * @param {string} equation String persamaan, cth: "12 + 34 = 64"
 * @returns {string} Hasil solusi, cth: "c,46" atau "correct"
 */
function solveMirrorEquation(equation) {
    // === 1. Parsing Manual ===
    // Karena tidak boleh pakai .split(), kita parse string secara manual
    // untuk mendapatkan strA, strB, dan strC.

    let strA = "";
    let strB = "";
    let strC = "";
    
    // 'part' melacak bagian mana dari persamaan yang sedang kita baca: 'a', 'b', atau 'c'
    let part = 'a'; 

    for (let i = 0; i < equation.length; i++) {
        const char = equation[i];

        if (char === ' ') {
            // Kita menemukan spasi, yang berarti pemisah
            if (part === 'a') {
                // Selesai membaca 'a', beralih ke 'b'
                part = 'b';
                i += 2; // Lewati " + "
            } else if (part === 'b') {
                // Selesai membaca 'b', beralih ke 'c'
                part = 'c';
                i += 2; // Lewati " = "
            }
        } else {
            // Tambahkan karakter ke string bagian yang relevan
            if (part === 'a') {
                strA += char;
            } else if (part === 'b') {
                strB += char;
            } else if (part === 'c') {
                strC += char;
            }
        }
    }

    // Ubah hasil parsing string menjadi angka
    const a = parseInt(strA);
    const b = parseInt(strB);
    const c = parseInt(strC);

    // === 2. Logika Pengecekan ===
    // Mengikuti prioritas: cek orisinal, lalu 'a', lalu 'b', lalu 'c'.

    // Cek 0: Apakah persamaan sudah benar?
    if (a + b === c) {
        return "correct";
    }

    // Cek 1: Apakah 'a' yang terbalik?
    const a_rev = reverseNumber(a);
    if (a_rev + b === c) {
        return `a,${a_rev}`;
    }

    // Cek 2: Apakah 'b' yang terbalik?
    const b_rev = reverseNumber(b);
    if (a + b_rev === c) {
        return `b,${b_rev}`;
    }

    // Cek 3: Apakah 'c' yang terbalik?
    const c_rev = reverseNumber(c);
    if (a + b === c_rev) {
        return `c,${c_rev}`;
    }

    // Cek 4: Tidak ada solusi yang ditemukan
    return "no solution";
}

// === Uji Coba (sesuai contoh di gambar) ===
console.log(`Input: "12 + 34 = 64"  ->  Output: ${solveMirrorEquation("12 + 34 = 64")}`);
console.log(`Input: "16 + 23 = 93"  ->  Output: ${solveMirrorEquation("16 + 23 = 93")}`);
console.log(`Input: "15 + 51 = 66"  ->  Output: ${solveMirrorEquation("15 + 51 = 66")}`);
console.log(`Input: "21 + 34 = 55"  ->  Output: ${solveMirrorEquation("21 + 34 = 55")}`);

// Uji coba tambahan untuk kasus 'a' dan 'b'
console.log(`Input: "21 + 10 = 22"  ->  Output: ${solveMirrorEquation("21 + 10 = 22")}`); // Harusnya a,12
console.log(`Input: "11 + 12 = 32"  ->  Output: ${solveMirrorEquation("11 + 12 = 32")}`); // Harusnya b,21
console.log(`Input: "1 + 2 = 4"     ->  Output: ${solveMirrorEquation("1 + 2 = 4")}`);    // Harusnya no solution
