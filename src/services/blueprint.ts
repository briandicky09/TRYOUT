export interface Blueprint {
  category: 'TWK' | 'TIU' | 'TKP';
  subcategory: string;
  count: number;
  instructions: string;
}

export const generateTWKBlueprint = (): Blueprint[] => [
  { category: 'TWK', subcategory: 'Nasionalisme', count: 6, instructions: 'Fokus pada studi kasus implementasi cinta tanah air, benturan kepentingan pribadi vs negara, dan menjaga persatuan. Bukan hafalan definisi.' },
  { category: 'TWK', subcategory: 'Integritas', count: 6, instructions: 'Fokus pada perilaku antikorupsi, penolakan gratifikasi, dilema moral di tempat kerja, dan tanggung jawab.' },
  { category: 'TWK', subcategory: 'Bela Negara', count: 6, instructions: 'Fokus pada ancaman modern (hoaks, cyber crime, radikalisme) dan respon warga negara dalam menjaga keamanan/persatuan.' },
  { category: 'TWK', subcategory: 'Pilar Negara (Pancasila & UUD)', count: 6, instructions: 'Implementasi nilai butir Pancasila dalam konflik masyarakat/pekerjaan, pemahaman fungsi lembaga negara, HAM dalam UUD 1945.' },
  { category: 'TWK', subcategory: 'Bahasa Indonesia', count: 6, instructions: 'Berikan stimulus paragraf/narasi panjang. Tanyakan gagasan utama, kesimpulan, kalimat efektif, atau perbaikan ejaan.' },
];

export const generateTIUBlueprint = (): Blueprint[] => [
  { category: 'TIU', subcategory: 'Numerik (Pecahan & Desimal)', count: 4, instructions: 'Operasi hitung campuran bilangan pecahan dan desimal. Buat soal unik dan sulit ditebak.' },
  { category: 'TIU', subcategory: 'Numerik (P/Q dan X/Y)', count: 5, instructions: 'Berikan nilai P dan Q dalam bentuk persamaan algebra atau operasi aritmatika. Tanyakan hubungan P dan Q (P>Q, P<Q, P=Q, atau tidak dapat ditentukan).' },
  { category: 'TIU', subcategory: 'Numerik (Perbandingan & Pekerjaan)', count: 5, instructions: 'Soal cerita perbandingan senilai/berbalik nilai. Contoh: tambahan pekerja agar selesai tepat waktu, atau kecepatan/jarak/waktu multi-step.' },
  { category: 'TIU', subcategory: 'Numerik (Deret)', count: 2, instructions: 'Deret angka dengan pola bertingkat, berselang, atau kombinasi operasi matematika.' },
  { category: 'TIU', subcategory: 'Verbal (Analogi & Silogisme)', count: 7, instructions: 'Analogi (hubungan kata seperti sebab-akibat, objek-fungsi) dan Silogisme (penarikan kesimpulan dari premis mayor/minor secara logis, bukan asumsi).' },
  { category: 'TIU', subcategory: 'Verbal (Kalimat Sepola)', count: 2, instructions: 'Menemukan kalimat dengan struktur S-P-O-K yang persis sama dengan soal.' },
  { category: 'TIU', subcategory: 'Logika Posisi (Seating/Rute)', count: 4, instructions: 'Soal analitis: susunan tempat duduk dengan syarat tertentu, atau menentukan kemungkinan rute/jalur antar kota. Pastikan jawaban unik.' },
  { category: 'TIU', subcategory: 'Figural', count: 6, instructions: 'Sertakan visualData berupa properti SVG raw (string <svg>...</svg>). Uji pola gambar, rotasi, pencerminan, atau analogi gambar.' },
];

export const generateTKPBlueprint = (): Blueprint[] => [
  { category: 'TKP', subcategory: 'Pelayanan Publik', count: 8, instructions: 'Studi kasus ASN menghadapi keluhan/pelayanan sulit. Opsi terbaik harus solutif dan sesuai prosedur.' },
  { category: 'TKP', subcategory: 'Jejaring Kerja', count: 8, instructions: 'Studi kasus kolaborasi tim, konflik antar rekan, atau berbagi informasi.' },
  { category: 'TKP', subcategory: 'Sosial Budaya', count: 8, instructions: 'Studi kasus lingkungan kerja majemuk, perbedaan agama/suku, toleransi, diskriminasi.' },
  { category: 'TKP', subcategory: 'TIK', count: 7, instructions: 'Studi kasus adaptasi sistem digital baru di instansi, efisiensi kerja dengan teknologi.' },
  { category: 'TKP', subcategory: 'Profesionalisme', count: 7, instructions: 'Studi kasus benturan deadline, prioritas kerja, gangguan urusan pribadi saat bertugas.' },
  { category: 'TKP', subcategory: 'Anti-Radikalisme', count: 7, instructions: 'Studi kasus respon pegawai saat melihat indikasi paham radikal, ujaran kebencian, atau upaya pemecah belah bangsa.' },
];
