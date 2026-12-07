import { MeetingBlueprint } from '../types/curriculum';

export const MEETING_BLUEPRINTS: MeetingBlueprint[] = [
  {
    id: 1,
    shortTitle: 'P1 · Kesehatan Lingkungan',
    fullTitle: 'Pertemuan 1: Isu Kesehatan Lingkungan di Indonesia',
    durationJp: '2 JP (2 × 40 menit)',
    objective:
      'Menganalisis isu kesehatan lingkungan di Indonesia, meliputi penyebaran penyakit berbasis lingkungan, ketersediaan air bersih, dan pengelolaan sampah.',
    coreConcepts: [
      'Penyebaran penyakit berbasis lingkungan',
      'Ketersediaan dan kualitas air bersih',
      'Pengelolaan sampah pada kawasan permukiman dan perairan',
    ],
    missingReferenceSlots: [
      'Data angka kasus penyakit berbasis lingkungan di Indonesia [Perlu dilengkapi dari dokumen materi]',
      'Daftar nama penyakit spesifik dan vektor utama sesuai bahan ajar [Perlu dilengkapi dari dokumen materi]',
      'Standar parameter kualitas air bersih dan volume timbulan sampah nasional [Perlu dilengkapi dari dokumen materi]',
    ],
    apersepsiPrompt:
      'Amati diorama kawasan permukiman dan aliran sungai di layar 3D. Klik ketiga zona lingkungan (Air Bersih, Pengelolaan Sampah, dan Genangan Sanitasi) untuk mengidentifikasi sumber masalah kesehatan lingkungan.',
    eksplorasiSummary:
      'Kesehatan lingkungan dipengaruhi oleh keterkaitan antara pengelolaan sampah, perlindungan sumber air bersih, serta pengendalian lingkungan fisik agar tidak memicu penyebaran penyakit berbasis lingkungan. Data spesifik Indonesia: [Perlu dilengkapi dari dokumen materi].',
    simulasiInstruction:
      'Ubah tiga variabel intervensi lingkungan di bawah ini dan amati perubahan langsung pada warna air sungai, tumpukan sampah, serta penyebaran partikel vektor di model 3D.',
    refleksiTask:
      'Tuliskan analisis hubungan antara pengelolaan sampah, ketersediaan air bersih, dan risiko penyakit berbasis lingkungan di sekitar tempat tinggalmu.',
    cameraPresets: [
      { id: 'overview', label: 'Tinjauan Kawasan', position: [12, 9, 13], target: [0, 1, 0] },
      { id: 'water', label: 'Zona Air Bersih', position: [-6, 5.5, 7], target: [-3.5, 1.2, 1] },
      { id: 'waste', label: 'Zona Sampah', position: [7, 5, 7], target: [3.6, 1, 1.4] },
      { id: 'vector', label: 'Zona Sanitasi', position: [1, 4.8, -7.5], target: [0.5, 0.5, -2.5] },
    ],
    hotspots: [
      {
        id: 'p1-water',
        title: 'Sumber Air Bersih & Aliran Sungai',
        subtitle: 'Ketersediaan Air Bersih',
        conceptFocus: 'Keterkaitan antara pencemaran perairan dan akses air layak konsumsi.',
        inquiryPrompt: 'Apa yang terjadi pada menara air dan sungai jika limbah masuk tanpa filtrasi?',
        referenceNote: 'Data cakupan air bersih Indonesia: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'water',
      },
      {
        id: 'p1-waste',
        title: 'Tempat Sampah Terbuka vs Unit Pemilahan',
        subtitle: 'Pengelolaan Sampah',
        conceptFocus: 'Pengelolaan sampah terpilah mencegah lindi mencemari tanah dan air.',
        inquiryPrompt: 'Bandingkan dampak penumpukan sampah terbuka dengan pemilahan terstruktur.',
        referenceNote: 'Komposisi dan data sampah sesuai lampiran: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'waste',
      },
      {
        id: 'p1-vector',
        title: 'Genangan Air & Lingkungan Permukiman',
        subtitle: 'Penyakit Berbasis Lingkungan',
        conceptFocus: 'Lingkungan lembap dan genangan air yang tidak terkelola memperbesar risiko penularan penyakit.',
        inquiryPrompt: 'Mengapa pengendalian sanitasi di sekitar rumah memengaruhi penyebaran penyakit?',
        referenceNote: 'Jenis penyakit berbasis lingkungan pada lampiran: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'vector',
      },
    ],
    inquiryQuestions: [
      {
        id: 'q1-1',
        prompt:
          'Jika sampah dibiarkan menumpuk terbuka di dekat aliran sungai, dampak langsung apa yang memengaruhi ketersediaan air bersih?',
        options: [
          {
            id: 'q1-1-a',
            label: 'Air lindi dan limbah terbawa aliran sungai sehingga menurunkan kualitas air baku',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Penumpukan sampah terbuka menghasilkan air lindi dan pencemar yang meresap ke tanah atau terbawa aliran permukaan menuju sungai, sehingga sumber air bersih ikut tercemar.',
          },
          {
            id: 'q1-1-b',
            label: 'Aliran sungai otomatis menetralkan seluruh limbah tanpa memengaruhi sumur warga',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Sungai memiliki daya dukung terbatas; beban pencemar dari sampah terbuka tetap merusak kualitas air dan dapat meresap ke air tanah dangkal.',
          },
          {
            id: 'q1-1-c',
            label: 'Sampah terbuka hanya berdampak pada estetika dan tidak berkaitan dengan kesehatan',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Selain mencemari air, timbunan sampah terbuka menjadi tempat berkembang biaknya vektor pembawa penyakit berbasis lingkungan.',
          },
        ],
      },
      {
        id: 'q1-2',
        prompt:
          'Manakah kombinasi tindakan yang paling efektif memutus rantai penyebaran penyakit berbasis lingkungan pada simulasi 3D?',
        options: [
          {
            id: 'q1-2-a',
            label: 'Menutup genangan, memilah sampah, dan melindungi sumber air dengan filtrasi',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Ketiga faktor saling terhubung: sanitasi genangan mengendalikan vektor, pemilahan sampah mencegah sumber pencemar, dan filtrasi menjaga mutu air bersih.',
          },
          {
            id: 'q1-2-b',
            label: 'Hanya menyaring air minum tanpa menangani genangan maupun sampah terbuka',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Menjaga air minum saja belum memutus vektor penyakit di genangan maupun sumber pencemaran berkelanjutan dari sampah.',
          },
        ],
      },
    ],
    learningFlow: [
      {
        stage: 'apersepsi',
        title: 'Apersepsi: Inspeksi Lingkungan 3D',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Guru memantik pertanyaan tentang kondisi sanitasi dan air di sekitar sekolah; siswa memutar diorama 3D kawasan permukiman dan mengetuk 3 titik masalah.',
        interactiveMechanic: 'Rotasi bebas 3D dan raycasting 3 hotspot zona lingkungan.',
      },
      {
        stage: 'eksplorasi',
        title: 'Eksplorasi: Analisis Keterkaitan 3 Isu',
        durationMinutes: 25,
        teacherAndStudentActivity:
          'Siswa mengidentifikasi hubungan antara penyakit berbasis lingkungan, ketersediaan air bersih, dan pengelolaan sampah menggunakan panduan dokumen materi.',
        interactiveMechanic: 'Panel konsep kontekstual terikat ke titik fokus kamera 3D.',
      },
      {
        stage: 'simulasi',
        title: 'Aktivitas Interaktif: Rekayasa Sanitasi Kawasan',
        durationMinutes: 25,
        teacherAndStudentActivity:
          'Siswa menguji kombinasi pengelolaan sampah, filtrasi air, dan pengendalian genangan serta menjawab pertanyaan diagnostik dengan umpan balik adaptif.',
        interactiveMechanic: 'Toggle 3 variabel lingkungan yang mengubah warna air, sampah, dan partikel vektor 3D.',
      },
      {
        stage: 'refleksi',
        title: 'Refleksi & Penugasan Mandiri',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa merumuskan kesimpulan kausal dan mencatat kondisi kesehatan lingkungan lokal untuk dibahas bersama guru.',
        interactiveMechanic: 'Catatan refleksi tersimpan otomatis ke Ringkasan Hasil Kerja.',
      },
    ],
    storyboard: [
      {
        sceneNumber: 'Adegan 1.1',
        stage: 'Apersepsi',
        visual3D: 'Diorama 3D permukiman tepi sungai dalam kondisi tercemar awal (air keruh, sampah menumpuk, partikel vektor melayang).',
        cameraAndInteraction: 'Kamera perspektif sudut lebar; siswa drag/swipe untuk orbit 360° dan tap 3 zona hotspot.',
        narrationSummary: 'Tiga isu kesehatan lingkungan saling terkait dalam satu ekosistem permukiman.',
        navigationFlow: 'Masuk ke tab Apersepsi → klik semua hotspot → lanjut ke Eksplorasi.',
      },
      {
        sceneNumber: 'Adegan 1.2',
        stage: 'Simulasi Interaktif',
        visual3D: 'Transisi visual real-time: air sungai berubah jernih, unit pemilahan 3-kompartemen aktif, partikel vektor berkurang.',
        cameraAndInteraction: 'Kamera otomatis menyorot zona terkait atau dikontrol manual; 3 kontrol intervensi di panel.',
        narrationSummary: 'Menunjukkan bukti visual bahwa perbaikan satu aspek saja tidak cukup tanpa penanganan terpadu.',
        navigationFlow: 'Ubah variabel simulasi → jawab kuis diagnostik → terima umpan balik adaptif.',
      },
    ],
  },
  {
    id: 2,
    shortTitle: 'P2 · Pemanasan Global',
    fullTitle: 'Pertemuan 2: Penyebab, Dampak, dan Penanggulangan Pemanasan Global',
    durationJp: '2 JP (2 × 40 menit)',
    objective:
      'Menganalisis penyebab, dampak, dan upaya penanggulangan pemanasan global.',
    coreConcepts: [
      'Penyebab pemanasan global dan peningkatan gas rumah kaca',
      'Dampak terhadap suhu bumi, lapisan es, dan kawasan pesisir',
      'Upaya penanggulangan berbasis mitigasi dan pelestarian vegetasi',
    ],
    missingReferenceSlots: [
      'Daftar jenis gas rumah kaca beserta kontribusinya menurut lampiran [Perlu dilengkapi dari dokumen materi]',
      'Data historis kenaikan suhu rata-rata dan tinggi muka air laut [Perlu dilengkapi dari dokumen materi]',
      'Contoh program penanggulangan spesifik dari dokumen ajar [Perlu dilengkapi dari dokumen materi]',
    ],
    apersepsiPrompt:
      'Putar model 3D Bumi dan lapisan atmosfernya. Ketuk bagian Atmosfer, Tudung Es Kutub, dan Kawasan Pesisir untuk mengamati mekanisme perangkap panas.',
    eksplorasiSummary:
      'Pemanasan global terjadi ketika peningkatan konsentrasi gas rumah kaca menahan lebih banyak radiasi panas di atmosfer sehingga suhu permukaan meningkat, es kutub mencair, dan ekosistem pesisir terdampak. Rincian data gas rumah kaca: [Perlu dilengkapi dari dokumen materi].',
    simulasiInstruction:
      'Geser tingkat emisi gas rumah kaca dan tutupan hutan, lalu aktifkan upaya penanggulangan untuk melihat perubahan ketebalan atmosfer, pantulan sinar panas inframerah, volume es kutub, dan genangan pesisir.',
    refleksiTask:
      'Jelaskan hubungan sebab-akibat antara aktivitas manusia penyebab emisi, dampak pemanasan global yang teramati pada model 3D, dan langkah penanggulangan yang paling realistis bagi siswa SMP.',
    cameraPresets: [
      { id: 'overview', label: 'Globe & Atmosfer', position: [0, 5.5, 13.5], target: [0, 0.5, 0] },
      { id: 'polar', label: 'Tudung Es Kutub', position: [4, 9.5, 6], target: [0, 3.2, 0] },
      { id: 'coast', label: 'Dampak Pesisir', position: [-6.5, 3.2, 8], target: [-2.2, 0.2, 2.2] },
    ],
    hotspots: [
      {
        id: 'p2-atmosphere',
        title: 'Lapisan Atmosfer & Radiasi Panas',
        subtitle: 'Penyebab Pemanasan Global',
        conceptFocus: 'Gas rumah kaca memantulkan kembali sebagian radiasi inframerah menuju permukaan Bumi.',
        inquiryPrompt: 'Apa perbedaan lintasan sinar inframerah saat lapisan gas rumah kaca menebal?',
        referenceNote: 'Komposisi gas rumah kaca utama: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'overview',
      },
      {
        id: 'p2-polar',
        title: 'Tudung Es Kutub',
        subtitle: 'Dampak Kenaikan Suhu',
        conceptFocus: 'Kenaikan suhu global mempercepat pencairan massa es kutub.',
        inquiryPrompt: 'Bagaimana perubahan ukuran tudung es saat emisi terus berada pada level tinggi?',
        referenceNote: 'Laju pencairan es kutub pada dokumen: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'polar',
      },
      {
        id: 'p2-coast',
        title: 'Kawasan Pesisir & Vegetasi',
        subtitle: 'Dampak & Penanggulangan',
        conceptFocus: 'Kenaikan permukaan laut mengancam pesisir, sementara tutupan vegetasi membantu penyerapan karbon.',
        inquiryPrompt: 'Bagaimana peran tutupan hutan dan pengurangan emisi terhadap stabilitas pesisir?',
        referenceNote: 'Data dampak di Indonesia dan target mitigasi: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'coast',
      },
    ],
    inquiryQuestions: [
      {
        id: 'q2-1',
        prompt:
          'Berdasarkan simulasi 3D, mengapa peningkatan emisi gas rumah kaca menyebabkan suhu permukaan Bumi naik?',
        options: [
          {
            id: 'q2-1-a',
            label: 'Lapisan gas rumah kaca menahan dan memantulkan kembali lebih banyak energi panas ke Bumi',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Energi cahaya matahari masuk ke permukaan Bumi, lalu radiasi panas inframerah yang dipancarkan kembali tertahan lebih kuat ketika konsentrasi gas rumah kaca meningkat.',
          },
          {
            id: 'q2-1-b',
            label: 'Atmosfer menghalangi seluruh cahaya matahari sehingga kutub menjadi lebih hangat',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Cahaya matahari tetap menembus atmosfer; pemanasan terjadi karena energi panas yang hendak keluar tertahan oleh gas rumah kaca.',
          },
        ],
      },
      {
        id: 'q2-2',
        prompt:
          'Upaya penanggulangan manakah yang memberikan pemulihan keseimbangan suhu paling kuat dalam simulasi?',
        options: [
          {
            id: 'q2-2-a',
            label: 'Mengurangi emisi sekaligus memperluas tutupan vegetasi penyerap karbon',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Pengurangan emisi menurunkan tambahan gas rumah kaca di sumbernya, sementara peningkatan vegetasi membantu penyerapan karbon dari atmosfer.',
          },
          {
            id: 'q2-2-b',
            label: 'Menaikkan emisi namun hanya memindahkan permukiman dari pesisir tanpa mitigasi',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Memindahkan permukiman tidak menghentikan penyebab pemanasan global sehingga lapisan es tetap mencair dan suhu terus meningkat.',
          },
        ],
      },
    ],
    learningFlow: [
      {
        stage: 'apersepsi',
        title: 'Apersepsi: Mengamati Efek Perangkap Panas',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa mengeksplorasi model 3D Bumi, sinar surya masuk, dan sinar inframerah yang terpantul di lapisan atmosfer.',
        interactiveMechanic: 'Inspeksi globe 3D dan 3 hotspot penyebab-dampak.',
      },
      {
        stage: 'eksplorasi',
        title: 'Eksplorasi: Mekanisme Penyebab & Dampak',
        durationMinutes: 25,
        teacherAndStudentActivity:
          'Siswa mencatat keterkaitan penyebab pemanasan global dengan dampak pencairan es dan kenaikan muka air laut sesuai dokumen materi.',
        interactiveMechanic: 'Pergantian sudut kamera otomatis ke kutub dan pesisir.',
      },
      {
        stage: 'simulasi',
        title: 'Aktivitas Interaktif: Simulasi Variabel Iklim',
        durationMinutes: 25,
        teacherAndStudentActivity:
          'Siswa mengatur slider emisi, tutupan hutan, dan strategi penanggulangan serta menguji pemahamannya lewat kuis kausalitas.',
        interactiveMechanic: 'Slider kontinu yang mengubah ketebalan atmosfer, laju sinar pantul, tinggi permukaan laut, dan ukuran es kutub.',
      },
      {
        stage: 'refleksi',
        title: 'Refleksi Aksi Penanggulangan',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa menuliskan rencana aksi penanggulangan pemanasan global skala sekolah dan rumah tangga.',
        interactiveMechanic: 'Lembar refleksi terstruktur tersimpan ke portofolio.',
      },
    ],
    storyboard: [
      {
        sceneNumber: 'Adegan 2.1',
        stage: 'Eksplorasi Globe',
        visual3D: 'Bumi 3D berputar perlahan dengan cincin atmosfer transparan, tudung es kutub putih, dan pulau pesisir.',
        cameraAndInteraction: 'Orbit bebas 360°; tap atmosfer/kutub/pesisir untuk memfokuskan kamera.',
        narrationSummary: 'Visualisasi sistem Bumi terpadu antara atmosfer, kriosfer, dan wilayah pesisir.',
        navigationFlow: 'Tap 3 titik inspeksi → lanjut ke Simulasi 3D.',
      },
      {
        sceneNumber: 'Adegan 2.2',
        stage: 'Simulasi Variabel',
        visual3D: 'Sinar inframerah merah-oranye memantul lebih sering saat emisi tinggi; air laut meluas menutupi dataran rendah pesisir.',
        cameraAndInteraction: 'Dua slider (Emisi & Tutupan Hutan) + sakelar Penanggulangan.',
        narrationSummary: 'Menghubungkan keputusan manusia dengan respons fisis sistem iklim.',
        navigationFlow: 'Atur slider → amati indikator → jawab pertanyaan analisis.',
      },
    ],
  },
  {
    id: 3,
    shortTitle: 'P3 · Energi Alternatif',
    fullTitle: 'Pertemuan 3: Krisis Energi & Potensi Energi Alternatif',
    durationJp: '2 JP (2 × 40 menit)',
    objective:
      'Mengidentifikasi masalah krisis energi dan menganalisis potensi energi alternatif sebagai solusi.',
    coreConcepts: [
      'Masalah krisis energi dan keterbatasan sumber energi fosil',
      'Prinsip kerja dan potensi energi surya, angin, dan air/mikrohidro',
      'Perencanaan bauran energi berkelanjutan untuk memenuhi kebutuhan listrik',
    ],
    missingReferenceSlots: [
      'Data cadangan dan konsumsi energi fosil Indonesia [Perlu dilengkapi dari dokumen materi]',
      'Potensi terukur energi surya, angin, dan air tiap wilayah pada lampiran [Perlu dilengkapi dari dokumen materi]',
      'Jenis energi alternatif tambahan lain apabila tercantum di dokumen [Perlu dilengkapi dari dokumen materi]',
    ],
    apersepsiPrompt:
      'Jelajahi taman pembangkit listrik 3D. Ketuk Pembangkit Fosil, Panel Surya, Turbin Angin, dan Mikrohidro untuk membandingkan cara kerja dan dampaknya.',
    eksplorasiSummary:
      'Ketergantungan tinggi pada energi fosil yang tidak terbarukan memicu risiko krisis energi serta emisi tinggi. Energi alternatif memanfaatkan potensi alam terbarukan seperti cahaya matahari, angin, dan aliran air. Data potensi Indonesia: [Perlu dilengkapi dari dokumen materi].',
    simulasiInstruction:
      'Atur bauran pasokan energi (Fosil, Surya, Angin, Air) serta kondisi potensi alam (Intensitas Surya & Kecepatan Angin). Perhatikan apakah lampu permukiman menyala penuh atau mengalami defisit krisis energi!',
    refleksiTask:
      'Berdasarkan simulasi komparatif 3D, susun rekomendasi bauran energi alternatif yang sesuai dengan potensi lingkungan daerahmu.',
    cameraPresets: [
      { id: 'overview', label: 'Taman Pembangkit', position: [13, 8.5, 14], target: [0, 1.5, 0] },
      { id: 'fossil', label: 'Pembangkit Fosil', position: [-7, 5, 7], target: [-4.2, 2, -1] },
      { id: 'renewables', label: 'Surya & Angin', position: [6.5, 5.5, 8], target: [2.5, 2.2, 0] },
      { id: 'hydro', label: 'Mikrohidro & Desa', position: [0, 4.5, 10], target: [0, 1, 3.5] },
    ],
    hotspots: [
      {
        id: 'p3-fossil',
        title: 'Pembangkit Listrik Fosil',
        subtitle: 'Masalah Krisis Energi',
        conceptFocus: 'Sumber daya fosil terbatas dan menghasilkan emisi pembakaran.',
        inquiryPrompt: 'Mengapa ketergantungan penuh pada pembangkit fosil berisiko menimbulkan krisis energi jangka panjang?',
        referenceNote: 'Estimasi ketersediaan energi fosil pada lampiran: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'fossil',
      },
      {
        id: 'p3-solar-wind',
        title: 'Panel Surya & Turbin Angin',
        subtitle: 'Energi Alternatif Terbarukan',
        conceptFocus: 'Energi surya dan angin bersifat terbarukan namun bergantung pada kondisi cuaca/potensi lokal.',
        inquiryPrompt: 'Bagaimana hubungan antara kecepatan angin / intensitas cahaya dengan kestabilan pasokan?',
        referenceNote: 'Data potensi surya dan angin nasional: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'renewables',
      },
      {
        id: 'p3-hydro',
        title: 'Pembangkit Mikrohidro & Permukiman',
        subtitle: 'Keandalan Pasokan Energi',
        conceptFocus: 'Kombinasi beragam energi alternatif menjaga pasokan listrik permukiman tetap stabil dan rendah emisi.',
        inquiryPrompt: 'Mengapa kombinasi lebih dari satu energi alternatif lebih andal dibanding satu sumber saja?',
        referenceNote: 'Potensi tenaga air dan contoh lokal: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'hydro',
      },
    ],
    inquiryQuestions: [
      {
        id: 'q3-1',
        prompt:
          'Mengapa penggunaan satu jenis energi alternatif saja (misalnya hanya panel surya) terkadang belum cukup tanpa kombinasi sumber lain?',
        options: [
          {
            id: 'q3-1-a',
            label: 'Karena potensi surya berubah mengikuti cuaca dan waktu, sehingga perlu bauran dengan angin atau air',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Energi alternatif bergantung pada kondisi alam yang bervariasi; mengombinasikan beberapa sumber terbarukan menjaga keandalan pasokan listrik.',
          },
          {
            id: 'q3-1-b',
            label: 'Karena panel surya menghasilkan asap pembakaran lebih besar daripada pembangkit fosil',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Panel surya mengubah energi cahaya menjadi listrik tanpa pembakaran bahan bakar fosil.',
          },
        ],
      },
      {
        id: 'q3-2',
        prompt:
          'Apa indikator utama teratasinya krisis energi dalam simulasi bauran energi yang berkelanjutan?',
        options: [
          {
            id: 'q3-2-a',
            label: 'Kebutuhan listrik terpenuhi stabil, emisi rendah, dan ketergantungan fosil berkurang drastis',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Solusi krisis energi tidak hanya mencukupi kebutuhan daya saat ini, tetapi juga beralih ke sumber terbarukan yang ramah lingkungan.',
          },
          {
            id: 'q3-2-b',
            label: 'Memaksimalkan pembangkit fosil hingga 100% agar cadangan bahan bakar cepat habis',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Ketergantungan 100% pada energi fosil justru mempercepat habisnya cadangan dan meningkatkan emisi.',
          },
        ],
      },
    ],
    learningFlow: [
      {
        stage: 'apersepsi',
        title: 'Apersepsi: Krisis Listrik & Sumber Pembangkit',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa mengamati perbedaan unit pembangkit fosil yang berasap dan unit energi terbarukan di taman pembangkit 3D.',
        interactiveMechanic: 'Eksplorasi 3D 4 jenis pembangkit listrik.',
      },
      {
        stage: 'eksplorasi',
        title: 'Eksplorasi: Identifikasi Masalah & Potensi Lokal',
        durationMinutes: 20,
        teacherAndStudentActivity:
          'Siswa mengkaji keterbatasan energi fosil dan memetakan karakteristik energi alternatif surya, angin, dan air.',
        interactiveMechanic: 'Inspeksi hotspot dan catatan konsep terikat lampiran.',
      },
      {
        stage: 'simulasi',
        title: 'Aktivitas Interaktif: Laboratorium Bauran Energi 3D',
        durationMinutes: 30,
        teacherAndStudentActivity:
          'Siswa merancang bauran energi untuk menyalakan kawasan permukiman 3D di bawah variasi kondisi alam (angin dan cahaya matahari).',
        interactiveMechanic: 'Mixer bauran energi yang menggerakkan turbin, asap cerobong, level tangki fosil, dan nyala lampu rumah 3D.',
      },
      {
        stage: 'refleksi',
        title: 'Refleksi Strategi Transisi Energi',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa merangkum rekomendasi energi alternatif yang paling tepat untuk wilayah tempat tinggalnya.',
        interactiveMechanic: 'Form refleksi terhubung ke Portofolio Siswa.',
      },
    ],
    storyboard: [
      {
        sceneNumber: 'Adegan 3.1',
        stage: 'Perbandingan Pembangkit',
        visual3D: 'Pembangkit fosil di kiri (cerobong + tangki cadangan), panel surya, turbin angin, dan mikrohidro di kanan terhubung ke rumah warga.',
        cameraAndInteraction: 'Tap masing-masing pembangkit untuk zoom kamera dan membaca prinsip kerjanya.',
        narrationSummary: 'Membandingkan energi tak terbarukan dengan beragam alternatif terbarukan.',
        navigationFlow: 'Inspeksi 3 zona pembangkit → buka Lab Bauran Energi.',
      },
      {
        sceneNumber: 'Adegan 3.2',
        stage: 'Uji Beban Permukiman',
        visual3D: 'Kecepatan putar turbin angin berubah sesuai angin; lampu jendela rumah menyala terang saat pasokan cukup atau meredup saat defisit.',
        cameraAndInteraction: 'Slider alokasi Fosil/Surya/Angin/Air + slider potensi cuaca.',
        narrationSummary: 'Membuktikan pentingnya diversifikasi energi alternatif.',
        navigationFlow: 'Seimbangkan pasokan → jawab analisis → simpan refleksi.',
      },
    ],
  },
  {
    id: 4,
    shortTitle: 'P4 · Proyek Pangan Lokal',
    fullTitle: 'Pertemuan 4: Tantangan Ketersediaan Pangan & Perancangan Proyek Penelitian',
    durationJp: '2 JP (2 × 40 menit)',
    objective:
      'Menganalisis tantangan ketersediaan pangan dan merancang proyek penelitian untuk mengatasi isu pangan lokal.',
    coreConcepts: [
      'Tantangan ketersediaan pangan (irigasi/iklim, kesuburan tanah, distribusi, kehilangan pasca-panen)',
      'Potensi komoditas pertanian pangan lokal sebagai solusi kemandirian pangan',
      'Metode ilmiah perancangan proyek penelitian (rumusan masalah, hipotesis, variabel, langkah kerja)',
    ],
    missingReferenceSlots: [
      'Daftar komoditas pangan lokal prioritas sesuai dokumen materi [Perlu dilengkapi dari dokumen materi]',
      'Data tantangan produksi atau kehilangan pangan pada lampiran [Perlu dilengkapi dari dokumen materi]',
      'Format baku LKPD/rubrik penelitian apabila ada ketentuan khusus [Perlu dilengkapi dari dokumen materi]',
    ],
    apersepsiPrompt:
      'Amati lahan budidaya pangan lokal 3D. Klik titik Irigasi, Kualitas Tanah, dan Penyimpanan Pasca-Panen untuk melihat tantangan ketersediaan pangan.',
    eksplorasiSummary:
      'Ketersediaan pangan menghadapi tantangan di sektor hulu hingga pasca-panen. Pemanfaatan dan inovasi pengolahan komoditas pertanian lokal dapat menjadi proyek penelitian nyata di tingkat SMP. Daftar komoditas rujukan: [Perlu dilengkapi dari dokumen materi].',
    simulasiInstruction:
      'Uji intervensi budidaya & penyimpanan pada lahan 3D, lalu susun rancangan proyek penelitian pangan lokal pada Perancang Proyek (Project Builder) agar siap dipresentasikan di Pertemuan 5.',
    refleksiTask:
      'Pastikan seluruh komponen rancangan proyek penelitianmu (komoditas lokal, rumusan masalah, variabel, dan prosedur) lengkap dan logis.',
    cameraPresets: [
      { id: 'overview', label: 'Lahan & Lab 3D', position: [12, 8.5, 12], target: [0, 1, 0] },
      { id: 'crops', label: 'Petak Tanaman', position: [-5, 4.8, 7], target: [-2, 0.8, 0] },
      { id: 'compost', label: 'Irigasi & Kompos', position: [5.5, 4.5, 7], target: [2.5, 1, -1.2] },
      { id: 'bench', label: 'Meja Sampel Proyek', position: [0.5, 3.8, 7.5], target: [0.5, 1, 3.2] },
    ],
    hotspots: [
      {
        id: 'p4-crops',
        title: 'Petak Budidaya Pangan Lokal',
        subtitle: 'Tantangan Produktivitas',
        conceptFocus: 'Ketersediaan air dan kesuburan tanah menentukan pertumbuhan dan hasil panen komoditas.',
        inquiryPrompt: 'Apa dampak langsung pada tanaman 3D bila irigasi dan nutrisi tanah tidak terjaga?',
        referenceNote: 'Jenis komoditas pangan lokal rujukan: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'crops',
      },
      {
        id: 'p4-compost',
        title: 'Rumah Kompos & Menara Irigasi',
        subtitle: 'Solusi Budidaya Berkelanjutan',
        conceptFocus: 'Pengolahan limbah organik menjadi kompos dan irigasi teratur mendukung ketahanan produksi.',
        inquiryPrompt: 'Bagaimana integrasi kompos dan irigasi efisien membantu petani lokal?',
        referenceNote: 'Data teknis budidaya lokal: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'compost',
      },
      {
        id: 'p4-bench',
        title: 'Meja Sampel & Penyimpanan Pasca-Panen',
        subtitle: 'Pengolahan & Pasca-Panen',
        conceptFocus: 'Pengolahan komoditas menjadi produk awet mengurangi susut pasca-panen dan meningkatkan nilai pangan lokal.',
        inquiryPrompt: 'Masalah pasca-panen apa yang dapat diselesaikan melalui proyek pengolahan pangan lokal?',
        referenceNote: 'Contoh produk olahan pada dokumen: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'bench',
      },
    ],
    inquiryQuestions: [
      {
        id: 'q4-1',
        prompt:
          'Dalam merancang proyek penelitian pengolahan komoditas pangan lokal, manakah pasangan variabel yang paling tepat?',
        options: [
          {
            id: 'q4-1-a',
            label: 'Variabel bebas: metode/suhu pengolahan; Variabel terikat: daya simpan atau kualitas produk pangan',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Variabel bebas adalah perlakuan yang sengaja diubah peneliti (misalnya metode atau komposisi pengolahan), sedangkan variabel terikat adalah hasil yang diukur.',
          },
          {
            id: 'q4-1-b',
            label: 'Variabel bebas: hasil uji rasa akhir; Variabel terikat: jenis komoditas yang sudah dibeli',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Hasil uji merupakan variabel yang diukur (variabel terikat), bukan variabel bebas yang dimanipulasi di awal eksperimen.',
          },
        ],
      },
    ],
    learningFlow: [
      {
        stage: 'apersepsi',
        title: 'Apersepsi: Tantangan dari Lahan ke Meja Makan',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa mengidentifikasi penyebab kerentanan pangan dari lahan budidaya hingga penyimpanan pasca-panen pada diorama 3D.',
        interactiveMechanic: 'Tap 3 zona lahan & laboratorium lapangan 3D.',
      },
      {
        stage: 'eksplorasi',
        title: 'Eksplorasi: Uji Faktor Ketahanan Pangan 3D',
        durationMinutes: 20,
        teacherAndStudentActivity:
          'Siswa mengaktifkan/menonaktifkan irigasi, kompos organik, dan penyimpanan pasca-panen untuk mengamati respons tanaman dan stok hasil panen 3D.',
        interactiveMechanic: 'Toggle 3 faktor agronomi dan tantangan pangan.',
      },
      {
        stage: 'simulasi',
        title: 'Aktivitas Interaktif: Perancang Proyek Penelitian',
        durationMinutes: 35,
        teacherAndStudentActivity:
          'Siswa mengisi Project Builder terstruktur (komoditas lokal, rumusan masalah, hipotesis, variabel, langkah kerja, uji hasil) dengan validasi konseptual otomatis.',
        interactiveMechanic: 'Form Builder Proyek Penelitian tervalidasi dan tersinkron ke Pertemuan 5.',
      },
      {
        stage: 'refleksi',
        title: 'Refleksi Kelayakan Rancangan',
        durationMinutes: 10,
        teacherAndStudentActivity:
          'Siswa meninjau kelengkapan rancangan proyek sebelum pelaksanaan dan presentasi pada pertemuan berikutnya.',
        interactiveMechanic: 'Checklist kesiapan proyek tersimpan otomatis.',
      },
    ],
    storyboard: [
      {
        sceneNumber: 'Adegan 4.1',
        stage: 'Analisis Lahan 3D',
        visual3D: 'Petak tanaman berubah tinggi, warna daun, dan kepadatan buahnya sesuai status irigasi dan kompos; wadah penyimpanan menunjukkan stok awet.',
        cameraAndInteraction: 'Tap zona lahan dan aktifkan sakelar faktor tantangan pangan.',
        narrationSummary: 'Menghubungkan faktor biologis dan pasca-panen dengan ketahanan pangan lokal.',
        navigationFlow: 'Uji faktor lahan → buka Perancang Proyek.',
      },
      {
        sceneNumber: 'Adegan 4.2',
        stage: 'Project Builder',
        visual3D: 'Kamera menyorot meja sampel prototipe komoditas saat siswa merancang penelitian.',
        cameraAndInteraction: 'Input terstruktur tiap langkah metode ilmiah dengan umpan balik kelayakan langsung.',
        narrationSummary: 'Menjembatani pemahaman konsep menjadi rancangan penelitian siswa.',
        navigationFlow: 'Lengkapi rancangan → simpan otomatis untuk Pertemuan 5.',
      },
    ],
  },
  {
    id: 5,
    shortTitle: 'P5 · Presentasi Proyek',
    fullTitle: 'Pertemuan 5: Presentasi Hasil Proyek Pengolahan Komoditas Pertanian Lokal',
    durationJp: '2 JP (2 × 40 menit)',
    objective:
      'Mempresentasikan hasil proyek penelitian tentang solusi pengolahan komoditas pertanian lokal.',
    coreConcepts: [
      'Alur presentasi ilmiah hasil proyek penelitian siswa',
      'Nilai tambah pengolahan komoditas pertanian lokal (daya simpan, gizi, ekonomi, keberlanjutan)',
      'Argumentasi berbasis data hasil pengujian dan evaluasi kritik audiens',
    ],
    missingReferenceSlots: [
      'Rubrik penilaian presentasi resmi sekolah/lampiran [Perlu dilengkapi dari dokumen materi]',
      'Contoh spesifikasi produk olahan komoditas lokal pada dokumen ajar [Perlu dilengkapi dari dokumen materi]',
    ],
    apersepsiPrompt:
      'Selamat datang di Panggung Pameran 3D. Ketuk tiga etalase produk di stan (Bahan Baku Lokal, Proses Pengolahan, dan Produk Jadi) untuk memeriksa kesiapan pameran.',
    eksplorasiSummary:
      'Presentasi ilmiah yang efektif menyampaikan latar belakang masalah pangan lokal, metode pengolahan yang diuji, hasil pengamatan, serta manfaat produk bagi masyarakat. Kriteria rubrik lampiran: [Perlu dilengkapi dari dokumen materi].',
    simulasiInstruction:
      'Jalankan Mode Presentasi 5-Slide menggunakan data proyekmu dari Pertemuan 4, sorot etalase 3D yang relevan, dan jawab pertanyaan kritis dari panelis untuk mendapatkan umpan balik kesiapan presentasi.',
    refleksiTask:
      'Tuliskan evaluasi diri setelah simulasi presentasi: bagian mana yang sudah kuat dan perbaikan apa yang diperlukan sebelum tampil di kelas.',
    cameraPresets: [
      { id: 'overview', label: 'Stan Pameran 3D', position: [0, 5.8, 12.5], target: [0, 1.8, 0] },
      { id: 'raw', label: 'Etalase Bahan Baku', position: [-4.8, 3.2, 5.5], target: [-2.8, 1.4, 0] },
      { id: 'process', label: 'Etalase Proses Olah', position: [0, 3.2, 6], target: [0, 1.4, 0] },
      { id: 'product', label: 'Etalase Produk Jadi', position: [4.8, 3.2, 5.5], target: [2.8, 1.4, 0] },
    ],
    hotspots: [
      {
        id: 'p5-raw',
        title: 'Etalase Bahan Baku Lokal',
        subtitle: 'Identifikasi Komoditas',
        conceptFocus: 'Menjelaskan karakteristik komoditas pertanian lokal dan alasan pemilihannya.',
        inquiryPrompt: 'Mengapa komoditas lokal ini potensial dan masalah apa yang ingin diselesaikan?',
        referenceNote: 'Komoditas lokal pada dokumen materi: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'raw',
      },
      {
        id: 'p5-process',
        title: 'Etalase Proses Pengolahan',
        subtitle: 'Metode & Pengujian Ilmiah',
        conceptFocus: 'Menjelaskan langkah pengolahan, variabel kontrol, serta perlakuan yang dibandingkan.',
        inquiryPrompt: 'Perlakuan apa yang membedakan metode pengolahanmu agar hasilnya lebih unggul?',
        referenceNote: 'Parameter pengujian mutu sesuai lampiran: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'process',
      },
      {
        id: 'p5-product',
        title: 'Etalase Produk Jadi & Kemasan',
        subtitle: 'Solusi & Keberlanjutan',
        conceptFocus: 'Memaparkan keunggulan produk olahan, daya simpan, dan kemasan ramah lingkungan.',
        inquiryPrompt: 'Bagaimana produk akhir menjawab isu ketahanan pangan lokal dan kelestarian lingkungan?',
        referenceNote: 'Kriteria evaluasi produk pada dokumen: [Perlu dilengkapi dari dokumen materi]',
        cameraPresetId: 'product',
      },
    ],
    inquiryQuestions: [
      {
        id: 'q5-1',
        prompt:
          'Saat panelis menanyakan bukti bahwa metode pengolahanmu lebih baik, jawaban presentasi manakah yang paling ilmiah?',
        options: [
          {
            id: 'q5-1-a',
            label: 'Menyajikan perbandingan data pengamatan antara perlakuan uji dan kontrol beserta alasannya',
            isCorrect: true,
            scientificFeedback:
              'Tepat. Klaim ilmiah dalam presentasi harus didukung oleh perbandingan hasil pengamatan yang terukur terhadap perlakuan kontrol.',
          },
          {
            id: 'q5-1-b',
            label: 'Menyatakan bahwa produk terasa enak menurut pendapat pribadi tanpa catatan pengamatan',
            isCorrect: false,
            scientificFeedback:
              'Perlu diperbaiki. Presentasi proyek IPA menuntut bukti data pengamatan yang sistematis, bukan sekadar opini subjektif.',
          },
        ],
      },
    ],
    learningFlow: [
      {
        stage: 'apersepsi',
        title: 'Apersepsi: Orientasi Stan Pameran 3D',
        durationMinutes: 10,
        teacherAndStudentActivity:
          'Siswa memeriksa tata letak stan pameran 3D yang menampilkan alur dari bahan baku lokal hingga produk jadi.',
        interactiveMechanic: 'Kamera zoom ke 3 etalase pameran 3D.',
      },
      {
        stage: 'eksplorasi',
        title: 'Eksplorasi: Struktur Presentasi Ilmiah',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa menelaah komponen wajib presentasi hasil proyek pengolahan komoditas lokal.',
        interactiveMechanic: 'Checklist komponen presentasi terhubung etalase 3D.',
      },
      {
        stage: 'simulasi',
        title: 'Aktivitas Interaktif: Pitch Deck & Uji Panelis',
        durationMinutes: 40,
        teacherAndStudentActivity:
          'Siswa menjalankan 5 slide presentasi terstruktur dari hasil proyek Pertemuan 4 dan menjawab pertanyaan panelis untuk memperoleh umpan balik adaptif.',
        interactiveMechanic: 'Presenter 5-slide yang menggerakkan kamera 3D otomatis antar etalase + simulasi tanya jawab.',
      },
      {
        stage: 'refleksi',
        title: 'Refleksi & Finalisasi Portofolio',
        durationMinutes: 15,
        teacherAndStudentActivity:
          'Siswa mengevaluasi kesiapan presentasi dan meninjau ringkasan hasil kerja dari Pertemuan 1 hingga 5.',
        interactiveMechanic: 'Ekspor/cetak Ringkasan Hasil Kerja Siswa.',
      },
    ],
    storyboard: [
      {
        sceneNumber: 'Adegan 5.1',
        stage: 'Stan Pameran 3D',
        visual3D: 'Stan pameran dengan 3 etalase kaca menyala (Bahan Baku, Proses Olah, Produk Jadi) dan papan display proyek.',
        cameraAndInteraction: 'Perpindahan kamera halus mengikuti slide presentasi yang sedang dipaparkan siswa.',
        narrationSummary: 'Mendukung alur presentasi visual dari hulu komoditas hingga produk akhir.',
        navigationFlow: 'Pilih slide 1–5 → kamera sorot etalase → jawab pertanyaan panelis.',
      },
    ],
  },
];
