const assistantLanguages = {
    en: {
        routeTitle: 'Plan your journey',
        routeEyebrow: 'ROUTE OPTIONS',
        welcome: 'Ask for a place, refine the results, or ask about your trip.',
        searching: 'Searching real OpenStreetMap place data…',
        mapMode: 'Local mode · real OpenStreetMap search; open-ended AI answers need a configured model.',
        connectedMode: 'AI connected · place facts are checked against OpenStreetMap results.',
        askLocation: 'Choose a city or allow location access so I can search nearby places.',
        noResults: 'OpenStreetMap returned no mapped places for this search. Try another category, city, or spelling.',
        found: 'I found {count} mapped {category} near {city}. The cards show the available map facts; requested traits without supporting data are marked unverified.',
        noSearchData: 'The place search service is unavailable right now. Please try again shortly.',
        chooseResult: 'I do not have a previous result to open or save. Search for a place first.',
        opened: 'Opening {name} on the map. Route details are available in the place panel.',
        saved: 'Saved {name} to Saved Places.',
        alreadySaved: '{name} is already in Saved Places.',
        chooseList: 'Open {name} in the place panel to choose a shared list.',
        noLists: 'Create a shared list first; this prototype stores lists in this browser.',
        upgradeLists: 'Shared lists are a Premium demo feature. Upgrade in the app to use them.',
        localGeneral: 'I can search real mapped places and answer from route, weather, and saved app data. Open-ended AI answers need a model connection; add OPENAI_API_KEY to the Vercel project to enable them.',
        weather: 'The route forecast shows possible rain about {distance} km along the planned route in roughly {minutes} minutes. It is an estimate, not a road observation.',
        weatherClear: 'No rain signal appeared at the three sampled points during the estimated trip. This is not a guarantee of clear weather.',
        weatherLoading: 'The route forecast is still loading. Please try again shortly.',
        weatherUnavailable: 'Live route weather is unavailable. Check a local forecast before travelling.',
        route: 'Your current {type} is to {name}: {distance}, about {time}.',
        noRoute: 'Set a destination or choose a place from a city guide to preview a route.',
        emergency: 'This prototype is not connected to emergency services. Contact local emergency services directly if you need urgent help.',
        error: 'I could not complete that request. Please try again.',
        onMap: 'Open map',
        save: 'Save',
        addList: 'Choose list',
        details: 'Place details',
        distance: 'Distance',
        rating: 'Rating',
        noRating: 'Not provided',
        price: 'Price',
        noPrice: 'Not listed',
        hours: 'Hours',
        unknown: 'Not verified',
        noImage: 'No photo in map data',
        criteria: 'Requested criteria',
        confirmed: 'Map data confirms',
        contradicted: 'Map data does not match',
        unverified: 'Not verified in map data',
        resultCount: 'results',
        city: 'places'
    },
    id: {
        routeTitle: 'Rencanakan perjalanan',
        routeEyebrow: 'PILIHAN RUTE',
        welcome: 'Minta rekomendasi tempat, perbaiki hasil pencarian, atau tanyakan perjalananmu.',
        searching: 'Mencari data tempat OpenStreetMap…',
        mapMode: 'Mode lokal · pencarian OpenStreetMap aktif; jawaban umum AI memerlukan model yang dikonfigurasi.',
        connectedMode: 'AI terhubung · fakta tempat diperiksa terhadap hasil OpenStreetMap.',
        askLocation: 'Pilih kota atau izinkan akses lokasi agar saya dapat mencari tempat di sekitar.',
        noResults: 'OpenStreetMap tidak menemukan tempat terpetakan untuk pencarian ini. Coba kategori, kota, atau ejaan lain.',
        found: 'Saya menemukan {count} {category} terpetakan di sekitar {city}. Kartu menampilkan fakta yang tersedia; kriteria tanpa data pendukung ditandai belum terverifikasi.',
        noSearchData: 'Layanan pencarian tempat sedang tidak tersedia. Coba lagi sebentar.',
        chooseResult: 'Belum ada hasil sebelumnya untuk dibuka atau disimpan. Cari tempat terlebih dahulu.',
        opened: 'Membuka {name} di peta. Detail rute tersedia di panel tempat.',
        saved: '{name} disimpan ke Tempat Tersimpan.',
        alreadySaved: '{name} sudah ada di Tempat Tersimpan.',
        chooseList: 'Buka {name} di panel tempat untuk memilih daftar bersama.',
        noLists: 'Buat daftar bersama terlebih dahulu; prototipe ini menyimpan daftar di browser ini.',
        upgradeLists: 'Daftar bersama adalah fitur demo Premium. Aktifkan Premium di aplikasi untuk menggunakannya.',
        localGeneral: 'Saya dapat mencari tempat terpetakan dan menjawab berdasarkan rute, cuaca, serta data aplikasi. Jawaban umum memerlukan koneksi model AI; tambahkan OPENAI_API_KEY di proyek Vercel untuk mengaktifkannya.',
        weather: 'Prakiraan rute menunjukkan kemungkinan hujan sekitar {distance} km di sepanjang rute dalam kira-kira {minutes} menit. Ini perkiraan, bukan pengamatan jalan.',
        weatherClear: 'Tidak ada sinyal hujan pada tiga titik sampel selama perkiraan perjalanan. Ini bukan jaminan cuaca cerah.',
        weatherLoading: 'Prakiraan rute masih dimuat. Coba lagi sebentar.',
        weatherUnavailable: 'Cuaca rute langsung tidak tersedia. Periksa prakiraan setempat sebelum bepergian.',
        route: 'Rute {type} saat ini menuju {name}: {distance}, sekitar {time}.',
        noRoute: 'Tentukan tujuan atau pilih tempat dari panduan kota untuk melihat rute.',
        emergency: 'Prototipe ini tidak terhubung ke layanan darurat. Hubungi layanan darurat setempat jika membutuhkan bantuan segera.',
        error: 'Permintaan belum dapat diselesaikan. Silakan coba lagi.',
        onMap: 'Buka peta',
        save: 'Simpan',
        addList: 'Pilih daftar',
        details: 'Detail tempat',
        distance: 'Jarak',
        rating: 'Rating',
        noRating: 'Tidak tersedia',
        price: 'Harga',
        noPrice: 'Tidak tercantum',
        hours: 'Jam buka',
        unknown: 'Belum terverifikasi',
        noImage: 'Foto tidak tersedia di data peta',
        criteria: 'Kriteria yang diminta',
        confirmed: 'Terkonfirmasi di data peta',
        contradicted: 'Data peta tidak cocok',
        unverified: 'Belum terverifikasi di data peta',
        resultCount: 'hasil',
        city: 'tempat'
    },
    jv: {
        routeTitle: 'Rencanakake perjalanan',
        routeEyebrow: 'PILIHAN RUTE',
        welcome: 'Takon panggonan, benakake asil panelusuran, utawa takon bab perjalananmu.',
        searching: 'Nggoleki data panggonan OpenStreetMap…',
        mapMode: 'Mode lokal · panelusuran OpenStreetMap aktif; jawaban umum AI mbutuhake model sing disambungake.',
        connectedMode: 'AI wis nyambung · informasi panggonan dicocogake karo OpenStreetMap.',
        askLocation: 'Pilih kutha utawa parengna akses lokasi supaya aku bisa nggoleki panggonan cedhak kene.',
        noResults: 'Ora ana panggonan sing kacathet ing OpenStreetMap. Coba kategori, kutha, utawa ejaan liyane.',
        found: 'Aku nemokake {count} {category} ing cedhak {city}. Sipat sing ora didhukung data peta tak tandhani durung diverifikasi.',
        noSearchData: 'Layanan panelusuran panggonan lagi ora bisa digunakake. Coba maneh mengko.',
        chooseResult: 'Durung ana asil sadurunge kanggo dibukak utawa disimpen. Goleki panggonan dhisik.',
        opened: 'Mbukak {name} ing peta. Rincian rute ana ing panel panggonan.',
        saved: '{name} wis disimpen.',
        alreadySaved: '{name} wis ana ing panggonan sing disimpen.',
        chooseList: 'Bukak {name} ing panel panggonan kanggo milih dhaptar bareng.',
        noLists: 'Gawe dhaptar bareng luwih dhisik.',
        upgradeLists: 'Dhaptar bareng kalebu fitur demo Premium.',
        localGeneral: 'Aku bisa nggoleki panggonan ing peta lan mangsuli nganggo data rute, cuaca, lan aplikasi. Pitakonan umum mbutuhake sambungan model AI.',
        weather: 'Prakiraan nuduhake kemungkinan udan udakara {distance} km ing rute sajrone kira-kira {minutes} menit. Iki mung perkiraan.',
        weatherClear: 'Ora ana tandha udan ing telung titik sing dipriksa. Ora ateges mesthi ora udan.',
        weatherLoading: 'Prakiraan rute isih dimuat. Coba maneh sedhela.',
        weatherUnavailable: 'Prakiraan cuaca rute ora kasedhiya. Priksa cuaca lokal sadurunge mangkat.',
        route: 'Rute menyang {name}: {distance}, kira-kira {time}.',
        noRoute: 'Pilih tujuan utawa panggonan saka pandhuan kutha kanggo ndeleng rute.',
        emergency: 'Aplikasi iki ora nyambung karo layanan darurat. Hubungi layanan darurat lokal yen butuh pitulungan.',
        error: 'Panjaluk iki durung bisa dirampungake. Coba maneh.',
        onMap: 'Deleng peta',
        save: 'Simpen',
        addList: 'Pilih dhaptar',
        details: 'Rincian panggonan',
        distance: 'Adohé',
        rating: 'Rating',
        noRating: 'Ora kasedhiya',
        price: 'Rega',
        noPrice: 'Ora kacathet',
        hours: 'Jam buka',
        unknown: 'Durung diverifikasi',
        noImage: 'Ora ana foto ing data peta',
        criteria: 'Sing dijaluk',
        confirmed: 'Dikuwatake data peta',
        contradicted: 'Ora cocog karo data peta',
        unverified: 'Durung diverifikasi ing data peta',
        resultCount: 'asil',
        city: 'panggonan'
    },
    su: {
        routeTitle: 'Rencanakeun perjalanan',
        routeEyebrow: 'PILIHAN RUTE',
        welcome: 'Tanyakeun tempat, pariksa deui hasilna, atawa tanyakeun ngeunaan lalampahan.',
        searching: 'Milarian data tempat OpenStreetMap…',
        mapMode: 'Mode lokal · pamilarian OpenStreetMap aktip; jawaban umum AI peryogi modél anu disambungkeun.',
        connectedMode: 'AI nyambung · inpormasi tempat dipariksa kana OpenStreetMap.',
        askLocation: 'Pilih kota atawa idinan lokasi sangkan abdi tiasa milarian tempat anu caket.',
        noResults: 'Teu aya tempat kacatet dina OpenStreetMap. Cobi kategori, kota, atawa éjahan séjén.',
        found: 'Kapanggih {count} {category} deukeut {city}. Sipat anu teu didukung ku data peta ditandaan can diverifikasi.',
        noSearchData: 'Layanan pamilarian tempat teu sayaga ayeuna. Cobi deui engké.',
        chooseResult: 'Teu acan aya hasil pikeun dibuka atawa disimpen. Pilarian tempat heula.',
        opened: 'Muka {name} dina peta. Rincian rute aya dina panel tempat.',
        saved: '{name} parantos disimpen.',
        alreadySaved: '{name} parantos aya dina tempat anu disimpen.',
        chooseList: 'Buka {name} dina panel tempat pikeun milih daptar babarengan.',
        noLists: 'Jieun daptar babarengan heula.',
        upgradeLists: 'Daptar babarengan kaasup fitur demo Premium.',
        localGeneral: 'Abdi tiasa milarian tempat dina peta sareng ngajawab tina data rute, cuaca, sareng aplikasi. Jawaban umum peryogi sambungan modél AI.',
        weather: 'Ramalan nunjukkeun kamungkinan hujan sakitar {distance} km dina rute kira-kira {minutes} menit deui. Ieu perkiraan.',
        weatherClear: 'Teu aya tanda hujan dina tilu titik anu dipariksa. Ieu sanés jaminan cuaca cerah.',
        weatherLoading: 'Ramalan rute masih dimuat. Cobi deui sakedap.',
        weatherUnavailable: 'Ramalan cuaca rute teu sayaga. Pariksa cuaca lokal sateuacan indit.',
        route: 'Rute ka {name}: {distance}, kira-kira {time}.',
        noRoute: 'Pilih tujuan atawa tempat tina pituduh kota pikeun ningali rute.',
        emergency: 'Aplikasi ieu teu nyambung ka layanan darurat. Hubungi layanan darurat lokal upami peryogi bantosan.',
        error: 'Pamundut teu acan tiasa diréngsékeun. Cobi deui.',
        onMap: 'Tingali peta',
        save: 'Simpen',
        addList: 'Pilih daptar',
        details: 'Rincian tempat',
        distance: 'Jarak',
        rating: 'Peunteun',
        noRating: 'Teu sayaga',
        price: 'Harga',
        noPrice: 'Teu kacatet',
        hours: 'Jam buka',
        unknown: 'Can diverifikasi',
        noImage: 'Teu aya poto dina data peta',
        criteria: 'Kriteria anu dipénta',
        confirmed: 'Dikonfirmasi ku data peta',
        contradicted: 'Teu cocog jeung data peta',
        unverified: 'Can diverifikasi dina data peta',
        resultCount: 'hasil',
        city: 'tempat'
    },
    mad: {
        welcome: 'Tanya tempat, pèlè hasilna, otaba tanya soal perjalanan.',
        searching: 'Nyare data tempat OpenStreetMap…',
        mapMode: 'Mode lokal · pencarian OpenStreetMap aktif; jawaban umum AI perlu model se nyambung.',
        connectedMode: 'AI nyambung · informasi tempat ecek ka OpenStreetMap.',
        askLocation: 'Pèlè kota otaba izinin lokasi sopaja bisa nyare tempat se dekat.',
        noResults: 'Tak ada tempat se tercatat e OpenStreetMap. Coba kategori, kota, otaba ejaan laèn.',
        found: 'Ketemu {count} {category} dekat {city}. Sifat se tak ada buktina e data peta ditandai belum diverifikasi.',
        noSearchData: 'Layanan pencarian tempat tak bisa e pakai. Coba pole sebentar.',
        chooseResult: 'Belum ada hasil se bisa e buka otaba e simpen. Nyare tempat dhulu.',
        opened: 'Muka {name} e peta. Rincian rute ada e panel tempat.',
        saved: '{name} la e simpen.',
        alreadySaved: '{name} la ada e Tempat Tersimpan.',
        chooseList: 'Buka {name} e panel tempat sopaja bisa milih daftar.',
        noLists: 'Bikin daftar bersama dhulu.',
        upgradeLists: 'Daftar bersama termasuk fitur demo Premium.',
        localGeneral: 'Bisa nyare tempat e peta sareng jawab dari data rute, cuaca, sareng aplikasi. Jawaban umum perlu sambungan model AI.',
        weather: 'Prakiraan nunjukka kemungkinan ojhân sekitar {distance} km e rute dalam kira-kira {minutes} menit. Ini perkiraan.',
        weatherClear: 'Tak ada tanda ojhân e tiga titik se e cek. Ini tak menjamin cuaca cerah.',
        weatherLoading: 'Prakiraan rute ghi dimuat. Coba pole.',
        weatherUnavailable: 'Prakiraan cuaca rute tak tersedia. Cek cuaca lokal sebelum berangkat.',
        route: 'Rute ka {name}: {distance}, kira-kira {time}.',
        noRoute: 'Pèlè tujuan otaba tempat dari panduan kota sopaja bisa lihat rute.',
        emergency: 'Aplikasi ini tak nyambung ka layanan darurat. Hubungi layanan darurat lokal mun perlu bantuan cepat.',
        error: 'Panjaluk tak bisa e rampung. Coba pole.',
        onMap: 'Buka peta',
        save: 'Simpen',
        addList: 'Pèlè daftar',
        details: 'Rincian tempat',
        distance: 'Jarak',
        rating: 'Rating',
        noRating: 'Tak tersedia',
        price: 'Harga',
        noPrice: 'Tak tercatat',
        hours: 'Jam buka',
        unknown: 'Belum e cek',
        noImage: 'Tak ada foto e data peta',
        criteria: 'Kriteria se e minta',
        confirmed: 'E pastèka data peta',
        contradicted: 'Tak cocok data peta',
        unverified: 'Belum e pastèka data peta',
        resultCount: 'hasil',
        city: 'tempat'
    },
    min: {
        welcome: 'Tanyo tempat, perbaiki hasil pencarian, atau tanyo soal perjalanan.',
        searching: 'Mancari data tempat OpenStreetMap…',
        mapMode: 'Mode lokal · pencarian OpenStreetMap aktif; jawaban umum AI paralu model nan tasambuang.',
        connectedMode: 'AI tasambuang · informasi tempat dicek jo OpenStreetMap.',
        askLocation: 'Pilih kota atau izinkan lokasi supayo ambo bisa mancari tempat dakek sinan.',
        noResults: 'Indak ado tempat nan tacatat di OpenStreetMap. Coba kategori, kota, atau ejaan lain.',
        found: 'Ambo mandapek {count} {category} dakek {city}. Sifat nan indak didukung data peta ditandai alun diverifikasi.',
        noSearchData: 'Layanan pencarian tempat sadang indak bisa dipakai. Coba baliak sabanta lai.',
        chooseResult: 'Alun ado hasil sabalunnyo untuak dibuka atau disimpan. Cari tempat dulu.',
        opened: 'Mambuka {name} di peta. Rincian rute ado di panel tempat.',
        saved: '{name} alah disimpan.',
        alreadySaved: '{name} alah ado di Tempat Tersimpan.',
        chooseList: 'Buka {name} di panel tempat untuak mamiliah daftar basamo.',
        noLists: 'Buek daftar basamo dulu.',
        upgradeLists: 'Daftar basamo adolah fitur demo Premium.',
        localGeneral: 'Ambo bisa mancari tempat di peta jo manjawab dari data rute, cuaca, jo aplikasi. Jawaban umum paralu sambungan model AI.',
        weather: 'Prakiraan rute manunjuakkan mungkin hujan sakitar {distance} km di rute dalam kira-kira {minutes} menit. Ko perkiraan.',
        weatherClear: 'Indak ado sinyal hujan di tigo titik nan dicek. Ko bukan jaminan cuaca cerah.',
        weatherLoading: 'Prakiraan rute masih dimuat. Coba baliak sabanta.',
        weatherUnavailable: 'Prakiraan cuaca rute indak tasadio. Cek cuaca lokal sabalun bajalan.',
        route: 'Rute ka {name}: {distance}, kira-kira {time}.',
        noRoute: 'Tantuakan tujuan atau pilih tempat dari panduan kota untuak mancaliak rute.',
        emergency: 'Aplikasi ko indak tasambuang ka layanan darurat. Hubungi layanan darurat lokal kalau butuh bantuan.',
        error: 'Panjaluk alun bisa disalasaikan. Coba baliak.',
        onMap: 'Buka peta',
        save: 'Simpan',
        addList: 'Pilih daftar',
        details: 'Rincian tempat',
        distance: 'Jarak',
        rating: 'Rating',
        noRating: 'Indak tasadio',
        price: 'Harga',
        noPrice: 'Indak tacatat',
        hours: 'Jam buka',
        unknown: 'Alun diverifikasi',
        noImage: 'Indak ado foto di data peta',
        criteria: 'Kriteria nan diminta',
        confirmed: 'Dikukuh-an data peta',
        contradicted: 'Indak cocok jo data peta',
        unverified: 'Alun diverifikasi di data peta',
        resultCount: 'hasil',
        city: 'tempat'
    },
    bug: {
        welcome: 'Tanyai tempat, parbaiki hasil pencarian, atau tanyai perjalananmu.',
        searching: 'Mancari data tempat OpenStreetMap…',
        mapMode: 'Mode lokal · pencarian OpenStreetMap aktif; jawaban umum AI perlu model se tersambung.',
        connectedMode: 'AI tersambung · informasi tempat diperiksa ke OpenStreetMap.',
        askLocation: 'Pilih kota atau izinkan lokasi agar bisa mancari tempat dekat sini.',
        noResults: 'Tena tempat tercatat di OpenStreetMap. Coba kategori, kota, atau ejaan lain.',
        found: 'Kutemukan {count} {category} dekat {city}. Sifat tanpa dukungan data peta ditandai belum terverifikasi.',
        noSearchData: 'Layanan pencarian tempat sementara tidak tersedia. Coba lagi sebentar.',
        chooseResult: 'Belum ada hasil sebelumnya untuk dibuka atau disimpan. Cari tempat dahulu.',
        opened: 'Membuka {name} di peta. Rincian rute ada di panel tempat.',
        saved: '{name} sudah disimpan.',
        alreadySaved: '{name} sudah ada di Tempat Tersimpan.',
        chooseList: 'Buka {name} di panel tempat untuk memilih daftar bersama.',
        noLists: 'Buat daftar bersama dahulu.',
        upgradeLists: 'Daftar bersama termasuk fitur demo Premium.',
        localGeneral: 'Bisa mencari tempat di peta dan menjawab dari data rute, cuaca, dan aplikasi. Jawaban umum perlu sambungan model AI.',
        weather: 'Prakiraan menunjukkan kemungkinan hujan sekitar {distance} km pada rute dalam kira-kira {minutes} menit. Ini perkiraan.',
        weatherClear: 'Tidak ada sinyal hujan di tiga titik yang diperiksa. Ini bukan jaminan cuaca cerah.',
        weatherLoading: 'Prakiraan rute masih dimuat. Coba lagi sebentar.',
        weatherUnavailable: 'Prakiraan cuaca rute tidak tersedia. Periksa cuaca setempat sebelum berangkat.',
        route: 'Rute ke {name}: {distance}, kira-kira {time}.',
        noRoute: 'Pilih tujuan atau tempat dari panduan kota untuk melihat rute.',
        emergency: 'Aplikasi ini tidak terhubung ke layanan darurat. Hubungi layanan darurat setempat jika perlu bantuan.',
        error: 'Permintaan belum dapat diselesaikan. Coba lagi.',
        onMap: 'Buka peta',
        save: 'Simpan',
        addList: 'Pilih daftar',
        details: 'Rincian tempat',
        distance: 'Jarak',
        rating: 'Rating',
        noRating: 'Tidak tersedia',
        price: 'Harga',
        noPrice: 'Tidak tercatat',
        hours: 'Jam buka',
        unknown: 'Belum diverifikasi',
        noImage: 'Tidak ada foto di data peta',
        criteria: 'Kriteria yang diminta',
        confirmed: 'Dikonfirmasi data peta',
        contradicted: 'Tidak cocok dengan data peta',
        unverified: 'Belum diverifikasi di data peta',
        resultCount: 'hasil',
        city: 'tempat'
    },
    bal: {
        welcome: 'Takon genah, ubah asil pencarian, utawi takon indik perjalanan.',
        searching: 'Ngaryanin data genah OpenStreetMap…',
        mapMode: 'Mode lokal · pencarian OpenStreetMap aktif; jawaban umum AI perlu model sane kasambung.',
        connectedMode: 'AI kasambung · informasi genah kapriksa ring OpenStreetMap.',
        askLocation: 'Pilih kota utawi izinkan lokasi mangda prasida ngalih genah sane paed.',
        noResults: 'Nenten wenten genah sane kacatet ring OpenStreetMap. Coba kategori, kota, utawi ejaan lianan.',
        found: 'Kapanggihin {count} {category} paed {city}. Sifat tanpa data peta sane nyokong katandain durung diverifikasi.',
        noSearchData: 'Layanan pencarian genah nenten prasida kaanggén mangkin. Coba malih.',
        chooseResult: 'Durung wenten asil sane prasida kabuka utawi kasimpen. Alih genah dumun.',
        opened: 'Ngebuka {name} ring peta. Rincian rute wenten ring panel genah.',
        saved: '{name} sampun kasimpen.',
        alreadySaved: '{name} sampun wenten ring Tempat Tersimpan.',
        chooseList: 'Buka {name} ring panel genah anggen milih daftar sareng.',
        noLists: 'Ngaryanin daftar sareng dumun.',
        upgradeLists: 'Daftar sareng kalebet fitur demo Premium.',
        localGeneral: 'Tiang prasida ngalih genah ring peta miwah ngajawab saking data rute, cuaca, miwah aplikasi. Jawaban umum perlu sambungan model AI.',
        weather: 'Prakiraan nuduang kemungkinan ujan kira-kira {distance} km ring rute sajroning {minutes} menit. Puniki perkiraan.',
        weatherClear: 'Nenten wenten sinyal ujan ring tiga titik sane kapriksa. Nenten dados jaminan cuaca becik.',
        weatherLoading: 'Prakiraan rute masih dimuat. Coba malih sekedap.',
        weatherUnavailable: 'Prakiraan cuaca rute nenten kasadia. Priksa cuaca lokal sadurung lunga.',
        route: 'Rute ka {name}: {distance}, kira-kira {time}.',
        noRoute: 'Pilih tujuan utawi genah saking panduan kota anggen nyingakin rute.',
        emergency: 'Aplikasi puniki nenten kasambung ka layanan darurat. Hubungi layanan darurat lokal yening perlu pitulungan.',
        error: 'Panjaluk durung prasida kaselesaiang. Coba malih.',
        onMap: 'Buka peta',
        save: 'Simpen',
        addList: 'Pilih daftar',
        details: 'Rincian genah',
        distance: 'Jarak',
        rating: 'Rating',
        noRating: 'Nenten kasadia',
        price: 'Harga',
        noPrice: 'Nenten kacatet',
        hours: 'Jam buka',
        unknown: 'Durung diverifikasi',
        noImage: 'Nenten wenten foto ring data peta',
        criteria: 'Kriteria sane kapidartayang',
        confirmed: 'Kakonfirmasi data peta',
        contradicted: 'Nenten cocok sareng data peta',
        unverified: 'Durung diverifikasi ring data peta',
        resultCount: 'asil',
        city: 'genah'
    },
    btk: {
        welcome: 'Tanya tempat, baen hasil pencarian, manang tanya soal perjalananmu.',
        searching: 'Mangalului data tempat OpenStreetMap…',
        mapMode: 'Mode lokal · pencarian OpenStreetMap aktif; jawaban umum AI mangihon model na tersambung.',
        connectedMode: 'AI tersambung · informasi tempat dipariksa tu OpenStreetMap.',
        askLocation: 'Pilih kota manang izin lokasi asa boi mangalului tempat na jonok.',
        noResults: 'Ndang adong tempat na tercatat di OpenStreetMap. Coba kategori, kota, manang ejaan na asing.',
        found: 'Dapot {count} {category} jonok {city}. Ciri na ndang didukung data peta ditandai ndang terverifikasi.',
        noSearchData: 'Layanan pencarian tempat dang boi dipake saonari. Coba muse.',
        chooseResult: 'Ndang adong hasil na boi dibuka manang disimpan. Lului tempat jolo.',
        opened: 'Mambuka {name} di peta. Rincian rute adong di panel tempat.',
        saved: '{name} nunga disimpan.',
        alreadySaved: '{name} nunga adong di Tempat Tersimpan.',
        chooseList: 'Buka {name} di panel tempat asa boi mamillit daftar rap.',
        noLists: 'Bahen daftar rap jolo.',
        upgradeLists: 'Daftar rap termasuk fitur demo Premium.',
        localGeneral: 'Boi mangalului tempat di peta jala mangalusi sian data rute, cuaca, dohot aplikasi. Jawaban umum mangihon sambungan model AI.',
        weather: 'Prakiraan patuduhon mungkin udan kira-kira {distance} km di rute dalam {minutes} menit. On do perkiraan.',
        weatherClear: 'Ndang adong sinyal udan di tolu titik na diperiksa. On ndang jaminan cuaca cerah.',
        weatherLoading: 'Prakiraan rute dang diproses dope. Coba muse.',
        weatherUnavailable: 'Prakiraan cuaca rute dang adong. Cek cuaca lokal andorang lao.',
        route: 'Rute tu {name}: {distance}, kira-kira {time}.',
        noRoute: 'Pilih tujuan manang tempat sian panduan kota asa boi mamereng rute.',
        emergency: 'Aplikasi on dang tersambung tu layanan darurat. Hubungi layanan darurat lokal molo mamorluhon bantuan.',
        error: 'Panjaluk dang boi dipasahat. Coba muse.',
        onMap: 'Buka peta',
        save: 'Simpan',
        addList: 'Pilih daftar',
        details: 'Rincian tempat',
        distance: 'Jarak',
        rating: 'Rating',
        noRating: 'Ndang adong',
        price: 'Harga',
        noPrice: 'Ndang tercatat',
        hours: 'Jam buka',
        unknown: 'Ndang terverifikasi',
        noImage: 'Ndang adong foto di data peta',
        criteria: 'Kriteria na diminta',
        confirmed: 'Dikonfirmasi data peta',
        contradicted: 'Ndang cocok data peta',
        unverified: 'Ndang terverifikasi di data peta',
        resultCount: 'hasil',
        city: 'tempat'
    },
    'id-medan': {
        welcome: 'Cari tempat, bahen hasil pencarian lebih pas, atau tanya soal perjalananmu.',
        searching: 'Lagi cari data tempat OpenStreetMap…',
        mapMode: 'Mode lokal · pencarian OpenStreetMap aktif; jawaban umum AI perlu model yang tersambung.',
        connectedMode: 'AI tersambung · informasi tempat dicek ke OpenStreetMap.',
        askLocation: 'Pilih kota atau izinkan lokasi biar bisa kucari tempat yang dekat.',
        noResults: 'Tak ada tempat tercatat di OpenStreetMap. Coba kategori, kota, atau ejaan lain.',
        found: 'Kutemukan {count} {category} dekat {city}. Ciri yang belum didukung data peta ditandai belum terverifikasi.',
        noSearchData: 'Layanan pencarian tempat lagi tak tersedia. Coba lagi sebentar.',
        chooseResult: 'Belum ada hasil sebelumnya untuk dibuka atau disimpan. Cari tempat dulu.',
        opened: 'Kubuka {name} di peta. Rincian rute ada di panel tempat.',
        saved: '{name} sudah kusimpan.',
        alreadySaved: '{name} sudah ada di Tempat Tersimpan.',
        chooseList: 'Buka {name} di panel tempat untuk memilih daftar bersama.',
        noLists: 'Bikin daftar bersama dulu.',
        upgradeLists: 'Daftar bersama termasuk fitur demo Premium.',
        localGeneral: 'Bisa kucari tempat di peta dan kujawab dari data rute, cuaca, dan aplikasi. Jawaban umum perlu sambungan model AI.',
        weather: 'Prakiraan nunjukkan kemungkinan hujan sekitar {distance} km di rute dalam kira-kira {minutes} menit. Ini perkiraan ya.',
        weatherClear: 'Tak ada sinyal hujan di tiga titik yang dicek. Bukan berarti pasti cerah.',
        weatherLoading: 'Prakiraan rute masih dimuat. Coba lagi sebentar ya.',
        weatherUnavailable: 'Prakiraan cuaca rute tak tersedia. Cek cuaca lokal sebelum jalan.',
        route: 'Rute ke {name}: {distance}, kira-kira {time}.',
        noRoute: 'Tentukan tujuan atau pilih tempat dari panduan kota untuk lihat rute.',
        emergency: 'Aplikasi ini tak tersambung ke layanan darurat. Hubungi layanan darurat lokal kalau perlu bantuan cepat.',
        error: 'Permintaan belum bisa kuselesaikan. Coba lagi ya.',
        onMap: 'Buka peta',
        save: 'Simpan',
        addList: 'Pilih daftar',
        details: 'Rincian tempat',
        distance: 'Jarak',
        rating: 'Rating',
        noRating: 'Tak tersedia',
        price: 'Harga',
        noPrice: 'Tak tercatat',
        hours: 'Jam buka',
        unknown: 'Belum terverifikasi',
        noImage: 'Tak ada foto di data peta',
        criteria: 'Kriteria yang diminta',
        confirmed: 'Dikonfirmasi data peta',
        contradicted: 'Tak cocok dengan data peta',
        unverified: 'Belum terverifikasi di data peta',
        resultCount: 'hasil',
        city: 'tempat'
    },
    ar: {
        routeTitle: 'خطط لرحلتك',
        routeEyebrow: 'خيارات المسار',
        welcome: 'ابحث عن مكان، أو حسّن النتائج، أو اسأل عن رحلتك.',
        searching: 'جارٍ البحث في بيانات الأماكن الحقيقية من OpenStreetMap…',
        mapMode: 'الوضع المحلي · البحث في OpenStreetMap متاح؛ الإجابات العامة تحتاج إلى ربط نموذج ذكاء اصطناعي.',
        connectedMode: 'الذكاء الاصطناعي متصل · تُراجع معلومات الأماكن مقابل بيانات OpenStreetMap.',
        askLocation: 'اختر مدينة أو اسمح بالوصول إلى موقعك للبحث عن أماكن قريبة.',
        noResults: 'لم تُرجع OpenStreetMap أماكن مسجلة لهذا البحث. جرّب فئة أو مدينة أو تهجئة أخرى.',
        found: 'وجدت {count} من {category} المسجلة قرب {city}. تعرض البطاقات بيانات الخريطة المتاحة، وتُعلّم السمات غير المدعومة بأنها غير مؤكدة.',
        noSearchData: 'خدمة البحث عن الأماكن غير متاحة الآن. حاول مرة أخرى بعد قليل.',
        chooseResult: 'لا توجد نتيجة سابقة لفتحها أو حفظها. ابحث عن مكان أولاً.',
        opened: 'أفتح {name} على الخريطة. تفاصيل المسار متاحة في لوحة المكان.',
        saved: 'تم حفظ {name} في الأماكن المحفوظة.',
        alreadySaved: '{name} محفوظ بالفعل.',
        chooseList: 'افتح {name} في لوحة المكان لاختيار قائمة مشتركة.',
        noLists: 'أنشئ قائمة مشتركة أولاً؛ تُحفظ القوائم في هذا المتصفح.',
        upgradeLists: 'القوائم المشتركة ميزة تجريبية ضمن Premium.',
        localGeneral: 'أستطيع البحث عن أماكن حقيقية والإجابة اعتماداً على بيانات المسار والطقس والتطبيق. للإجابات العامة، أضف OPENAI_API_KEY إلى مشروع Vercel لربط نموذج الذكاء الاصطناعي.',
        weather: 'تشير توقعات المسار إلى احتمال هطول المطر بعد نحو {minutes} دقيقة وعلى مسافة {distance} كم تقريباً. هذه تقديرات وليست رصداً للطريق.',
        weatherClear: 'لم تظهر إشارة للمطر في النقاط الثلاث التي فُحصت. هذا لا يضمن صفاء الطقس.',
        weatherLoading: 'لا تزال توقعات المسار قيد التحميل. حاول بعد قليل.',
        weatherUnavailable: 'توقعات الطقس المباشرة للمسار غير متاحة. تحقق من الطقس المحلي قبل السفر.',
        route: 'المسار الحالي إلى {name}: {distance}، والوقت التقريبي {time}.',
        noRoute: 'حدد وجهة أو اختر مكاناً من دليل المدينة لمعاينة المسار.',
        emergency: 'هذا النموذج غير متصل بخدمات الطوارئ. اتصل بخدمات الطوارئ المحلية مباشرة عند الحاجة العاجلة.',
        error: 'تعذر إكمال الطلب. حاول مرة أخرى.',
        onMap: 'افتح الخريطة',
        save: 'حفظ',
        addList: 'اختر قائمة',
        details: 'تفاصيل المكان',
        distance: 'المسافة',
        rating: 'التقييم',
        noRating: 'غير متاح',
        price: 'السعر',
        noPrice: 'غير مدرج',
        hours: 'ساعات العمل',
        unknown: 'غير مؤكد',
        noImage: 'لا توجد صورة في بيانات الخريطة',
        criteria: 'المعايير المطلوبة',
        confirmed: 'تؤكده بيانات الخريطة',
        contradicted: 'لا تطابقه بيانات الخريطة',
        unverified: 'غير مؤكد في بيانات الخريطة',
        resultCount: 'نتائج',
        city: 'أماكن'
    },
    'ar-EG': {
        routeTitle: 'خطط مشوارك',
        routeEyebrow: 'اختيارات الطريق',
        welcome: 'دوّر على مكان، أو ظبّط النتائج، أو اسألني عن مشوارك.',
        searching: 'بدور في بيانات الأماكن الحقيقية من OpenStreetMap…',
        mapMode: 'الوضع المحلي · البحث في OpenStreetMap شغال؛ الإجابات العامة محتاجة نموذج ذكاء اصطناعي متصل.',
        connectedMode: 'الذكاء الاصطناعي متصل · معلومات الأماكن بتتراجع مع بيانات OpenStreetMap.',
        askLocation: 'اختار مدينة أو اسمح بالموقع عشان أدور على أماكن قريبة.',
        noResults: 'OpenStreetMap ما رجّعش أماكن مسجلة للبحث ده. جرّب فئة أو مدينة أو كتابة تانية.',
        found: 'لقيت {count} من {category} مسجلة قريب من {city}. أي صفة من غير دليل في بيانات الخريطة هتظهر إنها مش مؤكدة.',
        noSearchData: 'خدمة البحث عن الأماكن مش متاحة دلوقتي. جرّب تاني كمان شوية.',
        chooseResult: 'مفيش نتيجة سابقة أفتحها أو أحفظها. دور على مكان الأول.',
        opened: 'بفتح {name} على الخريطة. تفاصيل الطريق موجودة في لوحة المكان.',
        saved: 'حفظت {name} في الأماكن المحفوظة.',
        alreadySaved: '{name} محفوظ بالفعل.',
        chooseList: 'افتح {name} في لوحة المكان واختار قائمة مشتركة.',
        noLists: 'اعمل قائمة مشتركة الأول؛ القوائم بتتحفظ في المتصفح ده.',
        upgradeLists: 'القوائم المشتركة من مميزات Premium التجريبية.',
        localGeneral: 'أقدر أدور على أماكن حقيقية وأجاوب من بيانات الطريق والطقس والتطبيق. للإجابات العامة، ضيف OPENAI_API_KEY لمشروع Vercel عشان توصل نموذج ذكاء اصطناعي.',
        weather: 'التوقعات بتشير لاحتمال مطر بعد حوالي {minutes} دقيقة وعلى بُعد {distance} كم تقريباً. ده تقدير مش رصد للطريق.',
        weatherClear: 'مفيش إشارة مطر في النقط التلاتة اللي اتفحصت. ده مش ضمان إن الجو صافي.',
        weatherLoading: 'توقعات الطريق لسه بتحمّل. جرّب بعد شوية.',
        weatherUnavailable: 'توقعات الطقس للطريق مش متاحة. راجع الطقس المحلي قبل ما تسافر.',
        route: 'الطريق الحالي لـ {name}: {distance}، والوقت حوالي {time}.',
        noRoute: 'حدد وجهة أو اختار مكان من دليل المدينة عشان تشوف الطريق.',
        emergency: 'النموذج ده مش متصل بخدمات الطوارئ. اتصل بخدمات الطوارئ المحلية لو محتاج مساعدة عاجلة.',
        error: 'ماقدرتش أكمل الطلب. جرّب تاني.',
        onMap: 'افتح الخريطة',
        save: 'احفظ',
        addList: 'اختار قائمة',
        details: 'تفاصيل المكان',
        distance: 'المسافة',
        rating: 'التقييم',
        noRating: 'مش متاح',
        price: 'السعر',
        noPrice: 'مش مدرج',
        hours: 'مواعيد العمل',
        unknown: 'مش مؤكد',
        noImage: 'مفيش صورة في بيانات الخريطة',
        criteria: 'المعايير المطلوبة',
        confirmed: 'بيانات الخريطة بتأكد',
        contradicted: 'بيانات الخريطة مش مطابقة',
        unverified: 'مش مؤكد في بيانات الخريطة',
        resultCount: 'نتائج',
        city: 'أماكن'
    },
    'ar-LB': {
        welcome: 'فتّش عن محل، أو حسّن النتائج، أو اسألني عن مشوارك.',
        searching: 'عم فتّش ببيانات الأماكن الحقيقية من OpenStreetMap…',
        mapMode: 'الوضع المحلي · البحث في OpenStreetMap متاح؛ الأجوبة العامة بدها نموذج ذكاء اصطناعي مربوط.',
        connectedMode: 'الذكاء الاصطناعي مربوط · معلومات الأماكن عم تنفحص مع بيانات OpenStreetMap.',
        askLocation: 'اختار مدينة أو اسمح بالموقع لفتّش عن أماكن قريبة.',
        noResults: 'OpenStreetMap ما لقى أماكن مسجّلة لهالبحث. جرّب فئة أو مدينة أو كتابة تانية.',
        found: 'لقيت {count} من {category} المسجّلة حدّ {city}. الصفات اللي ما عليها دليل بالخريطة مبينة إنها مش مؤكدة.',
        noSearchData: 'خدمة البحث عن الأماكن مش متاحة هلّق. جرّب كمان شوي.',
        chooseResult: 'ما في نتيجة سابقة افتحها أو إحفظها. فتّش عن محل بالأول.',
        opened: 'عم بفتح {name} عالخريطة. تفاصيل الطريق بلوحة المكان.',
        saved: 'حفظت {name} بالأماكن المحفوظة.',
        alreadySaved: '{name} محفوظ من قبل.',
        chooseList: 'افتح {name} بلوحة المكان واختار قائمة مشتركة.',
        noLists: 'اعمل قائمة مشتركة بالأول؛ القوائم بتنحفظ بهالمتصفح.',
        upgradeLists: 'القوائم المشتركة من ميزات Premium التجريبية.',
        localGeneral: 'فيني فتّش عن أماكن حقيقية وجاوب من بيانات الطريق والطقس والتطبيق. للأجوبة العامة، ضيف OPENAI_API_KEY لمشروع Vercel لربط نموذج ذكاء اصطناعي.',
        weather: 'التوقعات بتشير لاحتمال مطر بعد شي {minutes} دقيقة وعلى بُعد {distance} كم تقريباً. هيدا تقدير مش رصد للطريق.',
        weatherClear: 'ما ظهر مؤشر مطر بالنقاط التلاتة اللي تفحصت. هيدا مش ضمان إنو الجو صافي.',
        weatherLoading: 'توقعات الطريق بعدها عم تتحمّل. جرّب كمان شوي.',
        weatherUnavailable: 'توقعات الطقس للطريق مش متاحة. شيّك الطقس المحلي قبل السفر.',
        route: 'الطريق الحالي لـ {name}: {distance}، والوقت تقريباً {time}.',
        noRoute: 'حدّد وجهة أو اختار مكان من دليل المدينة لتشوف الطريق.',
        emergency: 'هالنموذج مش مربوط بخدمات الطوارئ. اتصل بخدمات الطوارئ المحلية إذا بدك مساعدة مستعجلة.',
        error: 'ما قدرت كمّل الطلب. جرّب مرة تانية.',
        onMap: 'افتح الخريطة',
        save: 'احفظ',
        addList: 'اختار قائمة',
        details: 'تفاصيل المكان',
        distance: 'المسافة',
        rating: 'التقييم',
        noRating: 'مش متاح',
        price: 'السعر',
        noPrice: 'مش مدرج',
        hours: 'ساعات العمل',
        unknown: 'مش مؤكد',
        noImage: 'ما في صورة ببيانات الخريطة',
        criteria: 'المعايير المطلوبة',
        confirmed: 'بيانات الخريطة بتأكد',
        contradicted: 'بيانات الخريطة مش مطابقة',
        unverified: 'مش مؤكد ببيانات الخريطة',
        resultCount: 'نتائج',
        city: 'أماكن'
    },
    'ar-Gulf': {
        welcome: 'ابحث عن مكان، أو حسّن النتائج، أو اسألني عن مشوارك.',
        searching: 'أبحث في بيانات الأماكن الحقيقية من OpenStreetMap…',
        mapMode: 'الوضع المحلي · البحث في OpenStreetMap متاح؛ الإجابات العامة تحتاج ربط نموذج ذكاء اصطناعي.',
        connectedMode: 'الذكاء الاصطناعي متصل · تُراجع معلومات الأماكن مع بيانات OpenStreetMap.',
        askLocation: 'اختر مدينة أو اسمح بالموقع عشان أبحث عن أماكن قريبة.',
        noResults: 'ما لقيت OpenStreetMap أماكن مسجلة لهالبحث. جرّب فئة أو مدينة أو كتابة ثانية.',
        found: 'لقيت {count} من {category} المسجلة قرب {city}. الصفات اللي ما عليها دليل بالخريطة تظهر غير مؤكدة.',
        noSearchData: 'خدمة البحث عن الأماكن غير متاحة الحين. جرّب بعد شوي.',
        chooseResult: 'ما عندي نتيجة سابقة أفتحها أو أحفظها. ابحث عن مكان أول.',
        opened: 'أفتح {name} على الخريطة. تفاصيل الطريق موجودة في لوحة المكان.',
        saved: 'حفظت {name} في الأماكن المحفوظة.',
        alreadySaved: '{name} محفوظ من قبل.',
        chooseList: 'افتح {name} في لوحة المكان واختر قائمة مشتركة.',
        noLists: 'أنشئ قائمة مشتركة أول؛ القوائم تنحفظ في هالمتصفح.',
        upgradeLists: 'القوائم المشتركة من مزايا Premium التجريبية.',
        localGeneral: 'أقدر أبحث عن أماكن حقيقية وأجاوب من بيانات الطريق والطقس والتطبيق. للإجابات العامة، أضف OPENAI_API_KEY لمشروع Vercel لربط نموذج ذكاء اصطناعي.',
        weather: 'التوقعات تشير لاحتمال المطر بعد حوالي {minutes} دقيقة وعلى بُعد {distance} كم تقريباً. هذا تقدير مب رصد للطريق.',
        weatherClear: 'ما ظهر مؤشر للمطر في النقاط الثلاث اللي تفحصت. هذا ما يضمن صفاء الجو.',
        weatherLoading: 'توقعات الطريق للحين تتحمّل. جرّب عقب شوي.',
        weatherUnavailable: 'توقعات الطقس للطريق مب متاحة. شيّك الطقس المحلي قبل السفر.',
        route: 'الطريق الحالي لـ {name}: {distance}، والوقت تقريباً {time}.',
        noRoute: 'حدد وجهة أو اختر مكان من دليل المدينة عشان تشوف الطريق.',
        emergency: 'هالنموذج مب متصل بخدمات الطوارئ. اتصل بخدمات الطوارئ المحلية إذا احتجت مساعدة عاجلة.',
        error: 'ما قدرت أكمل الطلب. جرّب مرة ثانية.',
        onMap: 'افتح الخريطة',
        save: 'احفظ',
        addList: 'اختر قائمة',
        details: 'تفاصيل المكان',
        distance: 'المسافة',
        rating: 'التقييم',
        noRating: 'غير متاح',
        price: 'السعر',
        noPrice: 'غير مدرج',
        hours: 'ساعات العمل',
        unknown: 'غير مؤكد',
        noImage: 'ما فيه صورة في بيانات الخريطة',
        criteria: 'المعايير المطلوبة',
        confirmed: 'بيانات الخريطة تؤكد',
        contradicted: 'بيانات الخريطة ما تطابق',
        unverified: 'غير مؤكد في بيانات الخريطة',
        resultCount: 'نتائج',
        city: 'أماكن'
    }
};

const assistantCategoryTerms = {
    cafes: ['cafe', 'cafes', 'coffee shop', 'coffee shops', 'coffee', 'café', 'kafe', 'kedai kopi', 'warung kopi', 'قهوة', 'مقهى', 'كافيه'],
    restaurants: ['restaurant', 'restaurants', 'food', 'dining', 'restoran', 'makan', 'rumah makan', 'warung', 'مطعم', 'مطاعم'],
    hospitals: ['hospital', 'hospitals', 'rumah sakit', 'rumah sakit umum', 'مستشفى', 'مستشفيات'],
    clinics: ['clinic', 'clinics', 'klinik', 'عيادة', 'عيادات'],
    pharmacies: ['pharmacy', 'pharmacies', 'drugstore', 'apotek', 'farmasi', 'صيدلية', 'صيدليات'],
    fuel: ['gas station', 'fuel station', 'petrol station', 'spbu', 'bensin', 'pom bensin', 'محطة وقود', 'بنزين'],
    supermarkets: ['supermarket', 'grocery', 'groceries', 'grocery store', 'super market', 'supermart', 'supermaket', 'toko kelontong', 'بقالة'],
    malls: ['mall', 'shopping mall', 'shopping center', 'shopping centre', 'pusat perbelanjaan', 'mal', 'مركز تسوق', 'مول'],
    clothing: ['clothing store', 'clothes shop', 'clothing', 'pakaian', 'toko baju', 'ملابس'],
    'language-centers': ['language center', 'language centre', 'language school', 'kursus bahasa', 'pusat bahasa', 'معهد لغة'],
    parks: ['park', 'parks', 'taman', 'حديقة', 'حدائق'],
    attractions: ['tourist attraction', 'attraction', 'attractions', 'tourist spot', 'tempat wisata', 'wisata', 'معلم سياحي', 'معالم سياحية'],
    gyms: ['gym', 'fitness center', 'fitness centre', 'workout', 'gymnasium', 'tempat gym', 'تمارين', 'نادي رياضي'],
    sports: ['sports center', 'sports centre', 'sports facility', 'lapangan olahraga', 'مركز رياضي'],
    libraries: ['library', 'libraries', 'perpustakaan', 'مكتبة', 'مكتبات'],
    hotels: ['hotel', 'hotels', 'penginapan', 'guest house', 'hotel', 'فندق', 'فنادق'],
    'beauty-salons': ['beauty salon', 'salon', 'hairdresser', 'salon kecantikan', 'صالون تجميل'],
    'train-stations': ['train station', 'railway station', 'stasiun', 'kereta', 'محطة قطار'],
    'bus-stations': ['bus station', 'terminal bus', 'bus terminal', 'محطة حافلات'],
    parking: ['parking', 'car park', 'parkir', 'موقف سيارات'],
    bakeries: ['bakery', 'bakeries', 'toko roti', 'toko kue', 'مخبز', 'مخابز'],
    beaches: ['beach', 'pantai', 'شاطئ', 'شواطئ'],
    museums: ['museum', 'museums', 'متحف', 'متاحف'],
    universities: ['university', 'universities', 'kampus', 'universitas', 'جامعة', 'جامعات'],
    'ev-charging': ['ev charger', 'charging station', 'electric vehicle charging', 'stasiun pengisian', 'شحن السيارات'],
    'beauty': ['cosmetics', 'beauty shop', 'kosmetik', 'مستحضرات تجميل'],
    'local-shops': ['shop', 'store', 'toko', 'محل', 'متجر']
};

const assistantCityAliases = {
    Jakarta: ['jakarta', 'جاكرتا'],
    Surabaya: ['surabaya', 'سورابايا'],
    Bandung: ['bandung', 'باندونغ'],
    Yogyakarta: ['yogyakarta', 'jogja', 'يوجياكرتا'],
    Malang: ['malang', 'مالانغ'],
    Semarang: ['semarang', 'سمارانغ'],
    Medan: ['medan', 'ميدان'],
    Denpasar: ['denpasar', 'دينباسار'],
    Palembang: ['palembang', 'باليمبانغ'],
    Makassar: ['makassar', 'ماكاسار'],
    Balikpapan: ['balikpapan', 'باليكبابان'],
    Manado: ['manado', 'مانادو'],
    'Banda Aceh': ['banda aceh', 'باندا آتشيه'],
    Jayapura: ['jayapura', 'جايابورا']
};

const assistantCriterionTerms = {
    color: {
        blue: ['blue', 'biru', 'أزرق', 'زرقاء'],
        pink: ['pink', 'merah muda', 'pink', 'وردي', 'وردية'],
        red: ['red', 'merah', 'أحمر', 'حمراء'],
        green: ['green', 'hijau', 'أخضر', 'خضراء'],
        yellow: ['yellow', 'kuning', 'أصفر', 'صفراء'],
        white: ['white', 'putih', 'أبيض', 'بيضاء'],
        black: ['black', 'hitam', 'أسود', 'سوداء']
    },
    quiet: ['quiet', 'quieter', 'more quiet', 'calm', 'peaceful', 'study', 'tenang', 'sunyi', 'sepi', 'belajar', 'هادئ', 'هادئة', 'أهدأ', 'للدراسة'],
    wifi: ['wifi', 'wi-fi', 'internet', 'good wifi', 'wi fi', 'إنترنت', 'واي فاي'],
    price: ['cheap', 'cheaper', 'more affordable', 'affordable', 'budget', 'inexpensive', 'murah', 'lebih murah', 'terjangkau', 'hemat', 'رخيص', 'رخيصة', 'أرخص', 'اقل سعر', 'أقل تكلفة', 'اقتصادي'],
    outdoor: ['outdoor seating', 'outdoor', 'terrace', 'patio', 'outside seating', 'teras', 'outdoor seat', 'جلسة خارجية', 'خارجي'],
    openNow: ['open now', 'open right now', 'currently open', 'buka sekarang', 'masih buka', 'مفتوح الآن', 'مفتوح الحين'],
    view: ['view', 'scenic', 'beautiful view', 'pemandangan', 'panorama', 'منظر', 'إطلالة'],
    photoFriendly: ['photo', 'photos', 'photogenic', 'instagram', 'aesthetic', 'pictures', 'foto', 'fotogenik', 'تصوير', 'للتصوير'],
    notCrowded: ['not crowded', 'uncrowded', 'less crowded', 'not busy', 'sepi', 'tidak ramai', 'هادئ وغير مزدحم', 'غير مزدحم'],
    comfortable: ['comfortable', 'cozy', 'comfortable atmosphere', 'nyaman', 'cozy', 'مريح', 'مريحة']
};

const assistantCategoryTranslations = {
    en: {},
    id: {
        cafes: 'kafe', restaurants: 'restoran', hospitals: 'rumah sakit', clinics: 'klinik', pharmacies: 'apotek',
        fuel: 'SPBU', supermarkets: 'supermarket', malls: 'mal', clothing: 'toko pakaian',
        'language-centers': 'pusat bahasa', parks: 'taman', attractions: 'tempat wisata',
        gyms: 'gym', sports: 'fasilitas olahraga', libraries: 'perpustakaan', hotels: 'hotel',
        'beauty-salons': 'salon kecantikan', 'train-stations': 'stasiun kereta', 'bus-stations': 'terminal bus',
        parking: 'tempat parkir', bakeries: 'toko roti', beaches: 'pantai', museums: 'museum',
        universities: 'universitas', 'ev-charging': 'stasiun pengisian kendaraan listrik'
    },
    ar: {
        cafes: 'مقاهٍ', restaurants: 'مطاعم', hospitals: 'مستشفيات', clinics: 'عيادات', pharmacies: 'صيدليات',
        fuel: 'محطات وقود', supermarkets: 'متاجر بقالة', malls: 'مراكز تسوق', clothing: 'متاجر ملابس',
        'language-centers': 'مراكز لغات', parks: 'حدائق', attractions: 'معالم سياحية', gyms: 'صالات رياضية',
        sports: 'مرافق رياضية', libraries: 'مكتبات', hotels: 'فنادق', 'beauty-salons': 'صالونات تجميل',
        'train-stations': 'محطات قطار', 'bus-stations': 'محطات حافلات', parking: 'مواقف سيارات',
        bakeries: 'مخابز', beaches: 'شواطئ', museums: 'متاحف', universities: 'جامعات'
    }
};

const assistantRouteCopy = {
    en: {
        routeTitle: 'Plan your journey',
        routeEyebrow: 'ROUTE OPTIONS',
        routeNeedLocation: 'Allow location access or select a city before planning a route.',
        routeNeedWeather: 'Set a starting location to check route weather.',
        routeLoading: 'Requesting road routes from OSRM…',
        routeWeatherLoading: 'Checking forecast at several points along each available route…',
        routeOption: 'Route',
        noRoutes: 'No route options are available for this destination.',
        fastestRoute: 'Fastest route',
        shortestRoute: 'Shortest route',
        lowerRainRoute: 'Lower sampled rain likelihood',
        alternativeRoute: 'Alternative route',
        estimatedRoute: 'Estimated route',
        estimatedWeatherUnavailable: 'Weather comparison unavailable for an estimated straight-line route.',
        weatherChecking: 'Checking forecasts at points along the selected route…',
        weatherUnavailable: 'Route weather is unavailable.',
        rainPossible: 'Possible rain at {count} sampled points · average precipitation probability {probability}%.',
        noRainSignal: 'No rain signal at {count} sampled points · average precipitation probability {probability}%. Not a guarantee of dry conditions.',
        trafficUnavailable: 'Traffic: unavailable from OSRM',
        trafficKnown: 'Traffic data available',
        tollUnavailable: 'Tolls: not reported',
        tollYes: 'Tolls: yes',
        tollNo: 'Tolls: no',
        roadConditionsUnavailable: 'Road conditions: unavailable',
        roadConditionsKnown: 'Road conditions available',
        safetyUnavailable: 'Road safety: unavailable',
        eta: 'ETA {time}',
        roadRoute: 'OSM road route',
        estimateOnly: 'Estimate only',
        estimateReason: 'Estimated straight-line route; no road, traffic, toll, or weather data is available.',
        fastestReason: 'Lowest provider-estimated travel time; live traffic is not included.',
        shortestReason: 'Shortest distance among the returned routes.',
        lowerRainReason: 'Lowest average precipitation probability at the sampled route points.',
        alternativeReason: 'Another distinct route returned by the routing provider.',
        onlyRouteReason: 'Only route returned by the provider.',
        comparisonLoading: 'Comparing forecasts at sampled points along available routes…',
        oneRouteWeather: 'Only one route was returned; a lower-rain alternative cannot be compared.',
        comparisonUnavailable: 'Route-weather comparison is unavailable; no rain-aware recommendation can be made.',
        noMeaningfulRainDifference: 'Available forecasts show no meaningful difference in sampled rain probability between these routes.',
        rainComparisonDisclaimer: 'Rain comparison uses hourly forecasts at sampled route points; it is approximate and cannot guarantee dry roads.',
        rainMayBePossible: 'Rain may be possible about {distance} km along the selected route, in roughly {minutes} min. Forecasts are approximate.',
        noRainSignalSelected: 'No rain signal at {count} sampled points (average probability {probability}%). This does not guarantee dry conditions.',
        routeNoDestination: 'Choose a destination first, then ask me to compare the available routes.',
        routeOnlyOne: 'The routing provider returned only one route, so there is no alternative route to select.',
        routeNoWeather: 'The route forecasts are not ready or unavailable, so I cannot compare rain exposure reliably.',
        routeSelected: 'Selected {name}: {distance}, about {time}. The route is shown on the map.',
        routeSelectedFastest: 'Selected the fastest provider-estimated route: {distance}, about {time}. OSRM does not include live traffic data.',
        routeSelectedShortest: 'Selected the shortest returned route: {distance}, about {time}.',
        routeSelectedRain: 'Selected the route with the lowest average rain probability at sampled points: {distance}, about {time}. This is not a rain-free guarantee.',
        routeSelectedAlternative: 'Selected another available route: {distance}, about {time}.',
        routeSelectedBalanced: 'Selected the best available balance of estimated travel time and sampled rain probability: {distance}, about {time}. This is not a dry-route guarantee.',
        tollUnsupported: 'The current OSRM service does not report toll-road status or provide a verified avoid-tolls option. I cannot confirm that any route avoids tolls.',
        trafficUnsupported: 'The current OSRM service does not provide live traffic data. Route times are provider estimates, not traffic-aware predictions.',
        safetyUnsupported: 'The current routing data does not report road safety, lighting, surface quality, or incident conditions. I cannot identify a safer route from these data.',
        comfortUnsupported: 'The current routing data does not report road comfort or surface conditions, so I cannot rank routes by comfort.',
        routeUnavailable: 'I cannot change the route yet. Set a destination and request directions first.'
    },
    id: {
        routeTitle: 'Rencanakan perjalanan',
        routeEyebrow: 'PILIHAN RUTE',
        routeNeedLocation: 'Izinkan akses lokasi atau pilih kota sebelum merencanakan rute.',
        routeNeedWeather: 'Tentukan titik awal untuk memeriksa cuaca rute.',
        routeLoading: 'Meminta beberapa rute jalan dari OSRM…',
        routeWeatherLoading: 'Memeriksa prakiraan di beberapa titik pada setiap rute…',
        routeOption: 'Rute',
        noRoutes: 'Tidak ada pilihan rute untuk tujuan ini.',
        fastestRoute: 'Rute tercepat',
        shortestRoute: 'Rute terpendek',
        lowerRainRoute: 'Kemungkinan hujan sampel lebih rendah',
        alternativeRoute: 'Rute alternatif',
        estimatedRoute: 'Rute perkiraan',
        estimatedWeatherUnavailable: 'Perbandingan cuaca tidak tersedia untuk rute garis lurus perkiraan.',
        weatherChecking: 'Memeriksa prakiraan di beberapa titik sepanjang rute terpilih…',
        weatherUnavailable: 'Cuaca rute tidak tersedia.',
        rainPossible: 'Hujan mungkin terjadi di {count} titik sampel · peluang rata-rata {probability}%.',
        noRainSignal: 'Tidak ada sinyal hujan di {count} titik sampel · peluang rata-rata {probability}%. Bukan jaminan jalan kering.',
        trafficUnavailable: 'Lalu lintas: tidak tersedia dari OSRM',
        trafficKnown: 'Data lalu lintas tersedia',
        tollUnavailable: 'Tol: tidak dilaporkan',
        tollYes: 'Tol: ya',
        tollNo: 'Tol: tidak',
        roadConditionsUnavailable: 'Kondisi jalan: tidak tersedia',
        roadConditionsKnown: 'Kondisi jalan tersedia',
        safetyUnavailable: 'Keselamatan jalan: tidak tersedia',
        eta: 'Tiba {time}',
        roadRoute: 'Rute jalan OSM',
        estimateOnly: 'Hanya perkiraan',
        estimateReason: 'Rute garis lurus perkiraan; data jalan, lalu lintas, tol, dan cuaca tidak tersedia.',
        fastestReason: 'Waktu tempuh perkiraan penyedia paling singkat; tidak termasuk lalu lintas langsung.',
        shortestReason: 'Jarak terpendek di antara rute yang dikembalikan.',
        lowerRainReason: 'Peluang hujan rata-rata paling rendah pada titik rute yang disampel.',
        alternativeReason: 'Rute berbeda lain yang dikembalikan penyedia.',
        onlyRouteReason: 'Hanya satu rute yang dikembalikan penyedia.',
        comparisonLoading: 'Membandingkan prakiraan di titik sampel pada rute yang tersedia…',
        oneRouteWeather: 'Hanya satu rute yang tersedia; alternatif dengan kemungkinan hujan lebih rendah tidak dapat dibandingkan.',
        comparisonUnavailable: 'Perbandingan cuaca rute tidak tersedia; rekomendasi berdasarkan hujan tidak dapat dibuat.',
        noMeaningfulRainDifference: 'Prakiraan yang tersedia tidak menunjukkan perbedaan berarti pada peluang hujan di titik sampel.',
        rainComparisonDisclaimer: 'Perbandingan hujan memakai prakiraan per jam di beberapa titik rute; hasilnya perkiraan dan tidak menjamin jalan kering.',
        rainMayBePossible: 'Hujan mungkin terjadi sekitar {distance} km pada rute terpilih dalam kira-kira {minutes} menit. Prakiraan bersifat perkiraan.',
        noRainSignalSelected: 'Tidak ada sinyal hujan di {count} titik sampel (peluang rata-rata {probability}%). Ini bukan jaminan jalan kering.',
        routeNoDestination: 'Pilih tujuan terlebih dahulu, lalu minta saya membandingkan rute yang tersedia.',
        routeOnlyOne: 'Penyedia rute hanya mengembalikan satu rute, jadi tidak ada alternatif.',
        routeNoWeather: 'Prakiraan rute belum siap atau tidak tersedia, jadi paparan hujan tidak dapat dibandingkan dengan andal.',
        routeSelected: 'Memilih {name}: {distance}, sekitar {time}. Rute ditampilkan di peta.',
        routeSelectedFastest: 'Memilih rute dengan perkiraan waktu penyedia tercepat: {distance}, sekitar {time}. OSRM tidak menyertakan lalu lintas langsung.',
        routeSelectedShortest: 'Memilih rute terpendek yang tersedia: {distance}, sekitar {time}.',
        routeSelectedRain: 'Memilih rute dengan peluang hujan rata-rata terendah di titik sampel: {distance}, sekitar {time}. Ini bukan jaminan bebas hujan.',
        routeSelectedAlternative: 'Memilih rute lain yang tersedia: {distance}, sekitar {time}.',
        routeSelectedBalanced: 'Memilih keseimbangan terbaik antara perkiraan waktu dan peluang hujan sampel: {distance}, sekitar {time}. Bukan jaminan jalan kering.',
        tollUnsupported: 'Layanan OSRM saat ini tidak melaporkan status tol atau menyediakan pilihan hindari tol yang terverifikasi. Saya tidak bisa memastikan rute bebas tol.',
        trafficUnsupported: 'Layanan OSRM saat ini tidak menyediakan data lalu lintas langsung. Waktu rute adalah perkiraan penyedia, bukan prediksi berbasis lalu lintas.',
        safetyUnsupported: 'Data rute saat ini tidak melaporkan keselamatan jalan, penerangan, kualitas permukaan, atau insiden. Saya tidak bisa menentukan rute yang lebih aman.',
        comfortUnsupported: 'Data rute saat ini tidak melaporkan kenyamanan atau permukaan jalan, jadi rute tidak dapat diurutkan berdasarkan kenyamanan.',
        routeUnavailable: 'Rute belum dapat diubah. Tentukan tujuan dan minta petunjuk arah terlebih dahulu.'
    },
    jv: {
        routeTitle: 'Rencanakake perjalanan',
        routeEyebrow: 'PILIHAN RUTE',
        routeNeedLocation: 'Wenehana idin lokasi utawa pilih kutha luwih dhisik kanggo ngrancang rute.',
        routeNeedWeather: 'Temtokake panggonan wiwitan kanggo mriksa cuaca rute.',
        routeLoading: 'Nyuwun sawetara rute dalan saka OSRM…',
        routeWeatherLoading: 'Mriksa prakiraan ing sawetara titik saben rute…',
        routeOption: 'Rute',
        noRoutes: 'Ora ana pilihan rute kanggo tujuan iki.',
        fastestRoute: 'Rute paling cepet',
        shortestRoute: 'Rute paling cendhak',
        lowerRainRoute: 'Kemungkinan udan sampel luwih sithik',
        alternativeRoute: 'Rute alternatif',
        estimatedRoute: 'Rute kira-kira',
        estimatedWeatherUnavailable: 'Prakiraan cuaca ora kasedhiya kanggo rute garis lurus kira-kira.',
        weatherChecking: 'Mriksa prakiraan ing sawetara titik rute sing dipilih…',
        weatherUnavailable: 'Prakiraan cuaca rute ora kasedhiya.',
        rainPossible: 'Udan bisa wae ana ing {count} titik sampel · kemungkinan rata-rata {probability}%.',
        noRainSignal: 'Ora ana tandha udan ing {count} titik sampel · kemungkinan rata-rata {probability}%. Ora njamin dalan garing.',
        trafficUnavailable: 'Kahanan lalu lintas ora kasedhiya',
        trafficKnown: 'Data lalu lintas kasedhiya',
        tollUnavailable: 'Informasi tol ora kasedhiya',
        tollYes: 'Ana tol',
        tollNo: 'Ora ana tol',
        roadConditionsUnavailable: 'Kahanan dalan ora kasedhiya',
        roadConditionsKnown: 'Kahanan dalan kasedhiya',
        safetyUnavailable: 'Keamanan dalan ora kasedhiya',
        eta: 'Tekan {time}',
        roadRoute: 'Rute dalan OSM',
        estimateOnly: 'Mung kira-kira',
        estimateReason: 'Rute iki mung kira-kira; data dalan, lalu lintas, tol, lan cuaca ora kasedhiya.',
        fastestReason: 'Perkiraan wektu saka panyedhiya paling cepet; ora kalebu lalu lintas langsung.',
        shortestReason: 'Jarak paling cendhak saka rute sing kasedhiya.',
        lowerRainReason: 'Kemungkinan udan rata-rata paling cilik ing titik rute sing diconto.',
        alternativeReason: 'Rute beda liyane saka panyedhiya.',
        onlyRouteReason: 'Panyedhiya mung menehi siji rute.',
        comparisonLoading: 'Mbandhingake prakiraan cuaca ing titik rute sing kasedhiya…',
        oneRouteWeather: 'Mung ana siji rute; ora bisa mbandhingake pilihan sing luwih sithik udane.',
        comparisonUnavailable: 'Prakiraan cuaca rute ora kasedhiya; ora bisa menehi saran adhedhasar udan.',
        noMeaningfulRainDifference: 'Prakiraan ora nuduhake bedane udan sing cetha ing titik sampel.',
        rainComparisonDisclaimer: 'Perbandingan udan saka prakiraan saben jam ing titik rute; iki mung perkiraan lan ora njamin dalan garing.',
        rainMayBePossible: 'Udan bisa wae ana udakara {distance} km ing rute sajrone {minutes} menit. Prakiraan mung kira-kira.',
        noRainSignalSelected: 'Ora ana tandha udan ing {count} titik sampel (rata-rata {probability}%). Dudu jaminan dalan garing.',
        routeNoDestination: 'Pilih tujuan luwih dhisik, banjur takon rute sing kasedhiya.',
        routeOnlyOne: 'Panyedhiya mung menehi siji rute, mula ora ana rute alternatif.',
        routeNoWeather: 'Prakiraan rute durung siyap utawa ora kasedhiya, mula udan ora bisa dibandhingake.',
        routeSelected: 'Milih {name}: {distance}, kira-kira {time}. Rute katon ing peta.',
        routeSelectedFastest: 'Milih rute kanthi perkiraan wektu paling cepet: {distance}, kira-kira {time}. OSRM ora ngemot lalu lintas langsung.',
        routeSelectedShortest: 'Milih rute paling cendhak: {distance}, kira-kira {time}.',
        routeSelectedRain: 'Milih rute kanthi kemungkinan udan rata-rata paling cilik: {distance}, kira-kira {time}. Iki dudu jaminan ora udan.',
        routeSelectedAlternative: 'Milih rute liyane sing kasedhiya: {distance}, kira-kira {time}.',
        routeSelectedBalanced: 'Milih imbangan paling apik antarane wektu lan kemungkinan udan sampel: {distance}, kira-kira {time}. Ora njamin dalan garing.',
        tollUnsupported: 'OSRM ora menehi informasi tol utawa pilihan hindari tol sing bisa dipesthekake. Aku ora bisa njamin rute tanpa tol.',
        trafficUnsupported: 'OSRM ora menehi data lalu lintas langsung. Wektu mung perkiraan panyedhiya.',
        safetyUnsupported: 'Data rute ora ngemot informasi keamanan, penerangan, kondisi dalan, utawa kacilakan. Aku ora bisa nemtokake rute luwih aman.',
        comfortUnsupported: 'Data rute ora ngemot kenyamanan utawa permukaan dalan, mula rute ora bisa diurutake saka nyaman.',
        routeUnavailable: 'Rute durung bisa diganti. Pilih tujuan lan jaluk arah dhisik.'
    },
    su: {
        routeTitle: 'Rencanakeun perjalanan',
        routeEyebrow: 'PILIHAN RUTE',
        routeNeedLocation: 'Idinan lokasi atanapi pilih kota heula pikeun ngarencanakeun rute.',
        routeNeedWeather: 'Tangtoskeun titik awal pikeun mariksa cuaca rute.',
        routeLoading: 'Nyuhunkeun sababaraha rute ti OSRM…',
        routeWeatherLoading: 'Mariksa prakiraan di sababaraha titik unggal rute…',
        routeOption: 'Rute',
        noRoutes: 'Teu aya pilihan rute pikeun tujuan ieu.',
        fastestRoute: 'Rute panggancangna',
        shortestRoute: 'Rute pangpondokna',
        lowerRainRoute: 'Kamungkinan hujan sampel leuwih handap',
        alternativeRoute: 'Rute alternatif',
        estimatedRoute: 'Rute perkiraan',
        estimatedWeatherUnavailable: 'Babandingan cuaca teu sayaga pikeun rute garis lempeng perkiraan.',
        weatherChecking: 'Mariksa prakiraan di sababaraha titik rute anu dipilih…',
        weatherUnavailable: 'Cuaca rute teu sayaga.',
        rainPossible: 'Hujan bisa waé aya di {count} titik sampel · kamungkinan rata-rata {probability}%.',
        noRainSignal: 'Teu aya sinyal hujan di {count} titik sampel · kamungkinan rata-rata {probability}%. Henteu ngajamin jalan garing.',
        trafficUnavailable: 'Data lalu lintas teu sayaga',
        trafficKnown: 'Data lalu lintas sayaga',
        tollUnavailable: 'Data tol teu aya',
        tollYes: 'Aya tol',
        tollNo: 'Teu aya tol',
        roadConditionsUnavailable: 'Kaayaan jalan teu sayaga',
        roadConditionsKnown: 'Kaayaan jalan sayaga',
        safetyUnavailable: 'Kasalametan jalan teu sayaga',
        eta: 'Sumping {time}',
        roadRoute: 'Rute jalan OSM',
        estimateOnly: 'Perkiraan wungkul',
        estimateReason: 'Ieu rute perkiraan; data jalan, lalu lintas, tol, jeung cuaca teu sayaga.',
        fastestReason: 'Perkiraan waktu ti panyadia panggancangna; teu kaasup lalu lintas langsung.',
        shortestReason: 'Jarak pangpondokna tina rute anu disayagikeun.',
        lowerRainReason: 'Kamungkinan hujan rata-rata panghandapna di titik rute sampel.',
        alternativeReason: 'Rute béda séjén ti panyadia.',
        onlyRouteReason: 'Panyadia ngan masihan hiji rute.',
        comparisonLoading: 'Ngabandingkeun prakiraan di titik rute anu sayaga…',
        oneRouteWeather: 'Ngan hiji rute anu sayaga; teu bisa ngabandingkeun alternatif anu leuwih saeutik hujan.',
        comparisonUnavailable: 'Babandingan cuaca rute teu sayaga; teu bisa méré rekomendasi hujan.',
        noMeaningfulRainDifference: 'Prakiraan teu némbongkeun bédana hujan anu penting dina titik sampel.',
        rainComparisonDisclaimer: 'Babandingan hujan nganggo prakiraan per jam di titik rute; hasilna perkiraan jeung teu ngajamin jalan garing.',
        rainMayBePossible: 'Hujan bisa waé aya kira-kira {distance} km dina rute dina {minutes} menit. Prakiraan perkiraan.',
        noRainSignalSelected: 'Teu aya sinyal hujan di {count} titik sampel (rata-rata {probability}%). Henteu ngajamin jalan garing.',
        routeNoDestination: 'Pilih tujuan heula, tuluy tanyakeun rute anu sayaga.',
        routeOnlyOne: 'Panyadia ngan masihan hiji rute, jadi teu aya rute alternatif.',
        routeNoWeather: 'Prakiraan rute can siap atawa teu sayaga, jadi hujan teu bisa dibandingkeun.',
        routeSelected: 'Milih {name}: {distance}, kira-kira {time}. Rute ditembongkeun dina peta.',
        routeSelectedFastest: 'Milih rute kalayan perkiraan waktu panggancangna: {distance}, kira-kira {time}. OSRM teu kaasup lalu lintas langsung.',
        routeSelectedShortest: 'Milih rute pangpondokna: {distance}, kira-kira {time}.',
        routeSelectedRain: 'Milih rute kalayan kamungkinan hujan rata-rata panghandapna: {distance}, kira-kira {time}. Henteu ngajamin teu hujan.',
        routeSelectedAlternative: 'Milih rute séjén anu sayaga: {distance}, kira-kira {time}.',
        routeSelectedBalanced: 'Milih kasaimbangan panghadéna antara waktu jeung hujan sampel: {distance}, kira-kira {time}. Henteu ngajamin jalan garing.',
        tollUnsupported: 'OSRM teu nyadiakeun data tol atawa pilihan hindarkeun tol anu bisa dipastikeun. Teu bisa ngajamin rute tanpa tol.',
        trafficUnsupported: 'OSRM teu nyadiakeun data lalu lintas langsung. Waktu rute ngan perkiraan panyadia.',
        safetyUnsupported: 'Data rute teu nyadiakeun kaamanan, penerangan, kaayaan jalan, atawa kajadian. Teu bisa nangtukeun rute leuwih aman.',
        comfortUnsupported: 'Data rute teu nyadiakeun kanyamanan atawa permukaan jalan, jadi teu bisa ngurutkeun rute dumasar kanyamanan.',
        routeUnavailable: 'Rute can bisa dirobah. Pilih tujuan sarta ménta arah heula.'
    },
    ar: {
        routeTitle: 'خطط لرحلتك',
        routeEyebrow: 'خيارات المسار',
        routeNeedLocation: 'اسمح بالموقع أو اختر مدينة قبل تخطيط المسار.',
        routeNeedWeather: 'حدد نقطة البداية لفحص طقس المسار.',
        routeLoading: 'جارٍ طلب مسارات طرق متعددة من OSRM…',
        routeWeatherLoading: 'جارٍ فحص التوقعات في نقاط متعددة على كل مسار متاح…',
        routeOption: 'المسار',
        noRoutes: 'لا توجد خيارات مسار لهذه الوجهة.',
        fastestRoute: 'أسرع مسار',
        shortestRoute: 'أقصر مسار',
        lowerRainRoute: 'احتمال مطر أقل في العينات',
        alternativeRoute: 'مسار بديل',
        estimatedRoute: 'مسار تقديري',
        estimatedWeatherUnavailable: 'مقارنة الطقس غير متاحة لمسار خط مستقيم تقديري.',
        weatherChecking: 'جارٍ فحص التوقعات في نقاط على المسار المحدد…',
        weatherUnavailable: 'طقس المسار غير متاح.',
        rainPossible: 'احتمال هطول المطر في {count} نقاط عينة · متوسط احتمال الهطول {probability}٪.',
        noRainSignal: 'لم تظهر إشارة مطر في {count} نقاط عينة · متوسط الاحتمال {probability}٪. هذا لا يضمن جفاف الطريق.',
        trafficUnavailable: 'حركة المرور: غير متاحة من OSRM',
        trafficKnown: 'بيانات حركة المرور متاحة',
        tollUnavailable: 'الرسوم: غير محددة',
        tollYes: 'رسوم: نعم',
        tollNo: 'رسوم: لا',
        roadConditionsUnavailable: 'حالة الطريق: غير متاحة',
        roadConditionsKnown: 'حالة الطريق متاحة',
        safetyUnavailable: 'سلامة الطريق: غير متاحة',
        eta: 'الوصول {time}',
        roadRoute: 'مسار طرق من OSM',
        estimateOnly: 'تقدير فقط',
        estimateReason: 'مسار تقديري بخط مستقيم؛ بيانات الطرق والمرور والرسوم والطقس غير متاحة.',
        fastestReason: 'أقل زمن تقديري لدى مزود التوجيه؛ لا يشمل حركة المرور المباشرة.',
        shortestReason: 'أقصر مسافة بين المسارات التي أعادها المزود.',
        lowerRainReason: 'أقل متوسط لاحتمال المطر عند نقاط المسار التي جرى أخذ عينات منها.',
        alternativeReason: 'مسار مختلف آخر أعاده مزود التوجيه.',
        onlyRouteReason: 'أعاد المزود مساراً واحداً فقط.',
        comparisonLoading: 'جارٍ مقارنة التوقعات عند نقاط العينات على المسارات المتاحة…',
        oneRouteWeather: 'أُعيد مسار واحد فقط؛ لا يمكن مقارنة بديل أقل مطراً.',
        comparisonUnavailable: 'مقارنة طقس المسارات غير متاحة؛ لا يمكن تقديم توصية مرتبطة بالمطر.',
        noMeaningfulRainDifference: 'لا تظهر التوقعات المتاحة فرقاً مهماً في احتمال المطر عند نقاط العينات.',
        rainComparisonDisclaimer: 'تعتمد المقارنة على توقعات ساعية لنقاط مختارة على المسار؛ وهي تقريبية ولا تضمن طريقاً جافاً.',
        rainMayBePossible: 'قد يهطل المطر على بُعد نحو {distance} كم على المسار المحدد خلال {minutes} دقيقة تقريباً. التوقعات تقريبية.',
        noRainSignalSelected: 'لم تظهر إشارة مطر في {count} نقاط عينة (متوسط الاحتمال {probability}٪). هذا لا يضمن جفاف الطريق.',
        routeNoDestination: 'اختر وجهة أولاً، ثم اطلب مقارنة المسارات المتاحة.',
        routeOnlyOne: 'أعاد مزود التوجيه مساراً واحداً فقط، لذلك لا يوجد مسار بديل للاختيار.',
        routeNoWeather: 'توقعات المسارات لم تجهز أو غير متاحة؛ لا يمكن مقارنة احتمال المطر بشكل موثوق.',
        routeSelected: 'تم اختيار {name}: {distance}، والوقت التقريبي {time}. المسار ظاهر على الخريطة.',
        routeSelectedFastest: 'تم اختيار أسرع مسار وفق تقدير المزود: {distance}، والوقت نحو {time}. لا تتضمن OSRM بيانات المرور المباشرة.',
        routeSelectedShortest: 'تم اختيار أقصر مسار متاح: {distance}، والوقت نحو {time}.',
        routeSelectedRain: 'تم اختيار المسار الأقل في متوسط احتمال المطر عند نقاط العينة: {distance}، والوقت نحو {time}. هذا لا يضمن طريقاً جافاً.',
        routeSelectedAlternative: 'تم اختيار مسار بديل متاح: {distance}، والوقت نحو {time}.',
        routeSelectedBalanced: 'تم اختيار أفضل توازن متاح بين زمن الرحلة واحتمال المطر في العينات: {distance}، والوقت نحو {time}. لا يوجد ضمان لطريق جاف.',
        tollUnsupported: 'خدمة OSRM الحالية لا تعرض حالة الرسوم ولا توفر خياراً مؤكداً لتجنبها. لا يمكنني تأكيد أن أي مسار يتجنب الرسوم.',
        trafficUnsupported: 'خدمة OSRM الحالية لا توفر بيانات مرور مباشرة. أوقات المسارات تقديرات وليست توقعات مبنية على الازدحام.',
        safetyUnsupported: 'بيانات التوجيه الحالية لا تعرض سلامة الطريق أو الإنارة أو جودة السطح أو الحوادث. لا أستطيع تحديد مسار أكثر أماناً.',
        comfortUnsupported: 'بيانات التوجيه الحالية لا تعرض راحة الطريق أو جودة سطحه، لذلك لا يمكنني ترتيب المسارات حسب الراحة.',
        routeUnavailable: 'لا يمكن تغيير المسار بعد. حدد وجهة واطلب الاتجاهات أولاً.'
    },
    'ar-EG': {
        routeTitle: 'خطط مشوارك',
        routeEyebrow: 'اختيارات الطريق',
        routeNeedLocation: 'اسمح بالموقع أو اختار مدينة قبل ما نخطط الطريق.',
        routeNeedWeather: 'حدد نقطة البداية عشان نفحص طقس الطريق.',
        routeLoading: 'بطلب كذا طريق من OSRM…',
        routeWeatherLoading: 'بفحص التوقعات في كذا نقطة على كل طريق…',
        routeOption: 'الطريق',
        noRoutes: 'مفيش اختيارات طريق للوجهة دي.',
        fastestRoute: 'أسرع طريق',
        shortestRoute: 'أقصر طريق',
        lowerRainRoute: 'احتمال مطر أقل في العينات',
        alternativeRoute: 'طريق بديل',
        estimatedRoute: 'طريق تقديري',
        estimatedWeatherUnavailable: 'مقارنة الطقس مش متاحة لطريق خط مستقيم تقديري.',
        weatherChecking: 'بفحص التوقعات في نقط على الطريق المحدد…',
        weatherUnavailable: 'طقس الطريق مش متاح.',
        rainPossible: 'ممكن تمطر في {count} نقط عينة · متوسط احتمال المطر {probability}٪.',
        noRainSignal: 'مفيش إشارة مطر في {count} نقط عينة · متوسط الاحتمال {probability}٪. ده مش ضمان إن الطريق ناشف.',
        trafficUnavailable: 'المرور: مش متاح من OSRM',
        trafficKnown: 'بيانات المرور متاحة',
        tollUnavailable: 'الرسوم: مش محددة',
        tollYes: 'رسوم: آه',
        tollNo: 'رسوم: لأ',
        roadConditionsUnavailable: 'حالة الطريق: مش متاحة',
        roadConditionsKnown: 'حالة الطريق متاحة',
        safetyUnavailable: 'سلامة الطريق: مش متاحة',
        eta: 'الوصول {time}',
        roadRoute: 'طريق من OSM',
        estimateOnly: 'تقدير بس',
        estimateReason: 'طريق تقديري بخط مستقيم؛ بيانات الطريق والمرور والرسوم والطقس مش متاحة.',
        fastestReason: 'أقل وقت تقديري من مزود التوجيه؛ مش شامل المرور المباشر.',
        shortestReason: 'أقصر مسافة بين الطرق اللي رجعت.',
        lowerRainReason: 'أقل متوسط لاحتمال المطر في نقاط الطريق اللي اتفحصت.',
        alternativeReason: 'طريق مختلف تاني رجعه مزود التوجيه.',
        onlyRouteReason: 'المزود رجّع طريق واحد بس.',
        comparisonLoading: 'بقارن التوقعات في نقاط على الطرق المتاحة…',
        oneRouteWeather: 'رجع طريق واحد بس؛ مش ممكن نقارن ببديل أقل مطر.',
        comparisonUnavailable: 'مقارنة طقس الطرق مش متاحة؛ مش ممكن نرشح طريق على أساس المطر.',
        noMeaningfulRainDifference: 'التوقعات المتاحة مش بتوضح فرق مهم في احتمال المطر بين الطرق.',
        rainComparisonDisclaimer: 'مقارنة المطر مبنية على توقعات ساعية في نقط من الطريق؛ تقديرية ومش ضمان لطريق ناشف.',
        rainMayBePossible: 'ممكن تمطر على بُعد حوالي {distance} كم في الطريق المحدد خلال {minutes} دقيقة. التوقعات تقديرية.',
        noRainSignalSelected: 'مفيش إشارة مطر في {count} نقط (متوسط الاحتمال {probability}٪). ده مش ضمان إن الطريق ناشف.',
        routeNoDestination: 'اختار وجهة الأول، وبعدها اطلب مقارنة الطرق المتاحة.',
        routeOnlyOne: 'مزود التوجيه رجّع طريق واحد بس، فمفيش طريق بديل.',
        routeNoWeather: 'توقعات الطرق لسه مش جاهزة أو مش متاحة، فمش هقدر أقارن المطر بدقة.',
        routeSelected: 'اخترت {name}: {distance}، والوقت حوالي {time}. الطريق ظاهر على الخريطة.',
        routeSelectedFastest: 'اخترت أسرع طريق حسب تقدير المزود: {distance}، والوقت حوالي {time}. OSRM مش بيشمل المرور المباشر.',
        routeSelectedShortest: 'اخترت أقصر طريق متاح: {distance}، والوقت حوالي {time}.',
        routeSelectedRain: 'اخترت الطريق بأقل متوسط لاحتمال المطر في النقط: {distance}، والوقت حوالي {time}. مفيش ضمان إن الطريق ناشف.',
        routeSelectedAlternative: 'اخترت طريق بديل متاح: {distance}، والوقت حوالي {time}.',
        routeSelectedBalanced: 'اخترت أحسن توازن متاح بين وقت الرحلة واحتمال المطر في العينات: {distance}، والوقت حوالي {time}. مش ضمان لطريق ناشف.',
        tollUnsupported: 'خدمة OSRM الحالية مش بتوضح الرسوم ومفيهاش اختيار مؤكد لتجنبها. مش هقدر أأكد إن طريق من غير رسوم.',
        trafficUnsupported: 'خدمة OSRM الحالية مش بتوفر بيانات مرور مباشرة. أوقات الطريق تقديرات مش توقعات حسب الزحمة.',
        safetyUnsupported: 'بيانات التوجيه الحالية مش بتوضح أمان الطريق أو الإنارة أو حالة السطح أو الحوادث. مش هقدر أحدد طريق أأمن.',
        comfortUnsupported: 'بيانات التوجيه مش بتوضح راحة الطريق أو سطحه، فمش هقدر أرتب الطرق حسب الراحة.',
        routeUnavailable: 'مش هقدر أغير الطريق دلوقتي. حدد وجهة واطلب الاتجاهات الأول.'
    }
};

function routeText(key, values = {}) {
    const language = assistantRouteCopy[currentVoiceLanguage]
        ? currentVoiceLanguage
        : currentVoiceLanguage.startsWith('ar') ? 'ar' : currentVoiceLanguage === 'en' ? 'en' : 'id';
    const template = assistantRouteCopy[language][key] || assistantRouteCopy.id[key] || key;
    return template.replace(/\{(\w+)\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
    );
}

function updateRouteLanguage() {
    const title = document.getElementById('route-modal-title');
    const eyebrow = document.getElementById('route-modal-eyebrow');
    if (title) title.textContent = routeText('routeTitle');
    if (eyebrow) eyebrow.textContent = routeText('routeEyebrow');
    if (AppState.routeOptions?.length) renderRouteOptions();
}

function assistantCopy(key) {
    const language = assistantLanguages[currentVoiceLanguage] ? currentVoiceLanguage : 'id';
    const selected = assistantLanguages[language];
    return selected[key] || assistantLanguages.id[key] || assistantLanguages.en[key] || key;
}

function assistantText(key, values = {}) {
    return assistantCopy(key).replace(/\{(\w+)\}/g, (match, name) =>
        Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
    );
}

function initializeAssistantLanguage() {
    const stored = localStorage.getItem('lead_assistant_language');
    const allowed = Object.keys(assistantLanguages);
    currentVoiceLanguage = allowed.includes(stored) ? stored : (currentLanguage === 'en' ? 'en' : 'id');
    changeVoiceLanguage(currentVoiceLanguage);
    renderAssistantWelcome();
    updateAssistantEngineNote();
}

function changeVoiceLanguage(language) {
    if (!assistantLanguages[language]) return;
    currentVoiceLanguage = language;
    localStorage.setItem('lead_assistant_language', language);
    ['voice-language', 'voice-ai-language'].forEach(id => {
        const select = document.getElementById(id);
        if (select) select.value = language;
    });
    updateVoiceSamplePhrases();
    renderAssistantWelcome();
    updateRouteLanguage();
}

function updateVoiceSamplePhrases() {
    const phrasesList = document.getElementById('voice-sample-phrases');
    if (!phrasesList) return;
    const phrases = voiceSamplePhrases[currentVoiceLanguage] || voiceSamplePhrases[currentVoiceLanguage.split('-')[0]] || voiceSamplePhrases.id;
    phrasesList.replaceChildren();
    phrases.forEach(phrase => {
        const item = document.createElement('li');
        item.textContent = phrase;
        phrasesList.appendChild(item);
    });
}

function renderAssistantWelcome() {
    const target = document.getElementById('assistant-welcome');
    if (target) target.textContent = assistantCopy('welcome');
    const status = document.getElementById('voice-ai-status');
    if (status && !AppState.assistantRequestId) status.textContent = assistantCopy('mapMode');
}

function updateAssistantEngineNote() {
    const note = document.getElementById('assistant-engine-note');
    if (!note) return;
    note.textContent = AppState.assistantEngine === 'connected'
        ? assistantCopy('connectedMode')
        : assistantCopy('mapMode');
}

function normalizeAssistantText(value) {
    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[أإآ]/g, 'ا')
        .replace(/ى/g, 'ي')
        .toLowerCase();
}

function includesAny(text, terms) {
    return terms.some(term => text.includes(normalizeAssistantText(term)));
}

function matchesAssistantTerm(text, term) {
    const normalizedTerm = normalizeAssistantText(term).trim();
    if (/^[a-z0-9 ]+$/.test(normalizedTerm)) {
        const escaped = normalizedTerm.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+');
        return new RegExp(`(^|[^a-z0-9])${escaped}($|[^a-z0-9])`).test(text);
    }
    return text.includes(normalizedTerm);
}

function detectAssistantCategories(text) {
    const normalized = normalizeAssistantText(text);
    const matched = Object.entries(assistantCategoryTerms)
        .filter(([, terms]) => terms.some(term => matchesAssistantTerm(normalized, term)))
        .map(([id]) => id);
    if (includesAny(normalized, ['study place', 'quiet place to study', 'place to study', 'مكان هادئ للدراسة'])) {
        matched.push('libraries', 'cafes');
    }
    return [...new Set(matched)].filter(id => placeCategories.some(category => category.id === id));
}

function detectAssistantCriteria(text) {
    const normalized = normalizeAssistantText(text);
    const criteria = {};
    for (const [criterion, terms] of Object.entries(assistantCriterionTerms)) {
        if (criterion === 'color') {
            const color = Object.entries(terms).find(([, values]) =>
                values.some(value => normalized.includes(normalizeAssistantText(value)))
            );
            if (color) criteria.color = color[0];
        } else if (includesAny(normalized, terms)) {
            criteria[criterion] = criterion === 'price' ? 'affordable' : true;
        }
    }
    const radius = normalized.match(/(?:within|under|less than|within|radius|dalam|kurang dari|jarak)\s*(\d+(?:[.,]\d+)?)\s*(?:km|kilometers?|kilometres?)/);
    if (radius) criteria.radiusKm = Math.min(50, Math.max(1, Number(radius[1].replace(',', '.'))));
    if (includesAny(normalized, ['near me', 'near my location', 'nearby', 'near my current location', 'dekat saya', 'di sekitar saya', 'قريب مني', 'بالقرب مني', 'موقعي الحالي'])) {
        criteria.nearMe = true;
    }
    return criteria;
}

function parseAssistantOrdinal(text) {
    const normalized = normalizeAssistantText(text);
    const numeric = normalized.match(/\b(?:the\s+)?(\d{1,2})(?:st|nd|rd|th)?\b/);
    if (numeric) return Number(numeric[1]);
    const ordinals = [
        ['first', '1st', 'pertama', 'yang pertama', 'الأول', 'الاولى'],
        ['second', '2nd', 'kedua', 'yang kedua', 'الثاني', 'الثانية'],
        ['third', '3rd', 'ketiga', 'yang ketiga', 'الثالث', 'الثالثة'],
        ['fourth', '4th', 'keempat', 'yang keempat', 'الرابع', 'الرابعة'],
        ['fifth', '5th', 'kelima', 'yang kelima', 'الخامس', 'الخامسة']
    ];
    const index = ordinals.findIndex(terms => includesAny(normalized, terms));
    return index === -1 ? null : index + 1;
}

function detectAssistantCity(text) {
    const normalized = normalizeAssistantText(text);
    return cities.find(city => (assistantCityAliases[city.name] || [city.name])
        .some(alias => matchesAssistantTerm(normalized, alias))) || null;
}

function detectAssistantRouteIntent(text) {
    const hasRouteContext = AppState.routeOptions.length > 0 || AppState.selectedDestination;
    const routeWords = includesAny(text, [
        'route', 'directions', 'direction', 'navigate', 'rute', 'arah', 'jalan',
        'مسار', 'طريق', 'another way', 'cara lain', 'alternatif'
    ]);
    const rainPreference = includesAny(text, [
        'avoid rain', 'dont want rain', "don't want rain", 'least rain', 'less rain',
        'do not want to drive through rain', 'dont want to drive through rain', "don't want to drive through rain",
        'less rain on route', 'lower rain', 'lowest rain', 'rain-aware',
        'hindari hujan', 'tidak mau hujan', 'tidak lewat hujan', 'jalur minim hujan',
        'تجنب المطر', 'بدون مطر', 'أقل مطر'
    ]);
    const fastest = includesAny(text, ['fastest', 'quickest', 'fast route', 'tercepat', 'paling cepat', 'أسرع']);
    const shortest = includesAny(text, ['shortest', 'shorter route', 'terpendek', 'paling pendek', 'أقصر']);
    const alternative = includesAny(text, ['another route', 'alternative route', 'another way', 'alternate route', 'rute lain', 'jalur lain', 'مسار بديل']);
    const tolls = includesAny(text, ['avoid toll', 'no toll', 'without toll', 'hindari tol', 'tanpa tol', 'تجنب الرسوم', 'بدون رسوم']);
    const traffic = includesAny(text, ['avoid traffic', 'avoid congestion', 'less traffic', 'hindari macet', 'hindari kemacetan', 'تجنب الازدحام']);
    const safety = includesAny(text, ['safer', 'safest', 'safety', 'lebih aman', 'rute aman', 'أكثر أمانا', 'الأكثر أمانا']);
    const comfort = includesAny(text, ['comfortable route', 'road comfort', 'smooth road', 'jalan nyaman', 'nyaman', 'طريق مريح']);
    if (!(routeWords || hasRouteContext && (rainPreference || fastest || shortest || alternative || tolls || traffic || safety || comfort))) return null;
    if (tolls) return { action: 'route_limitations', routePreference: 'avoid_tolls' };
    if (traffic) return { action: 'route_limitations', routePreference: 'avoid_traffic' };
    if (safety) return { action: 'route_limitations', routePreference: 'safer' };
    if (comfort) return { action: 'route_limitations', routePreference: 'comfortable' };
    if (rainPreference && fastest) return { action: 'choose_route', routePreference: 'fastest_lower_rain' };
    if (rainPreference) return { action: 'choose_route', routePreference: 'lower_rain' };
    if (alternative) return { action: 'choose_route', routePreference: 'alternative' };
    if (shortest) return { action: 'choose_route', routePreference: 'shortest' };
    if (fastest) return { action: 'choose_route', routePreference: 'fastest' };
    return null;
}

function detectAssistantPlan(message) {
    const normalized = normalizeAssistantText(message);
    const categories = detectAssistantCategories(normalized);
    const detectedCriteria = detectAssistantCriteria(normalized);
    const context = AppState.assistantSearchContext;
    const ordinal = parseAssistantOrdinal(normalized);
    const routeIntent = detectAssistantRouteIntent(normalized);
    if (routeIntent) return { ...routeIntent, reply: '', criteria: {}, categoryIds: [] };
    if ((AppState.routeOptions.length || AppState.selectedDestination) &&
        includesAny(normalized, ['rain', 'weather', 'hujan', 'cuaca', 'مطر', 'طقس'])) {
        return { action: 'local_weather', reply: '', criteria: {}, categoryIds: [] };
    }
    const hasMapAction = includesAny(normalized, [
        'show on map', 'open on map', 'on the map', 'where is the', 'locate it', 'map it',
        'tunjukkan di peta', 'buka di peta', 'lihat di peta', 'tampilkan di peta', 'di peta',
        'على الخريطة', 'افتح الخريطة', 'أرني على الخريطة', 'وين المكان'
    ]);
    const hasSaveAction = includesAny(normalized, [
        'save it', 'save this', 'save the', 'bookmark it', 'simpan', 'catat', 'احفظ', 'حفظ'
    ]);
    if (hasMapAction && AppState.assistantResults.length) {
        return { action: 'open_result', resultIndex: ordinal, reply: '', criteria: {}, categoryIds: [] };
    }
    if (hasSaveAction && AppState.assistantResults.length) {
        return { action: 'save_result', resultIndex: ordinal, reply: '', criteria: {}, categoryIds: [] };
    }

    const searchRequested = includesAny(normalized, [
        'find', 'search', 'look for', 'recommend', 'show me', 'nearby', 'where can i',
        'cari', 'carikan', 'tolong cari', 'rekomendasi', 'tunjukkan', 'ada', 'golek', 'golekk',
        'milarian', 'nyare', 'alihkan', 'ابحث', 'أبحث', 'دور', 'وين احصل', 'أريد', 'ابغى'
    ]);
    const hasRefinement = includesAny(normalized, [
        'cheaper', 'more affordable', 'quiet', 'quieter', 'with wifi', 'outdoor', 'open now',
        'less crowded', 'closer', 'nearer', 'murah', 'lebih murah', 'lebih tenang', 'wifi',
        'sepi', 'tidak ramai', 'buka sekarang', 'terjangkau', 'هادئ', 'أرخص', 'أهدأ',
        'واي فاي', 'أقل ازدحاما', 'مفتوح الآن'
    ]);
    if ((searchRequested || categories.length || (context && (hasRefinement || Object.keys(detectedCriteria).length))) &&
        (categories.length || context || searchRequested)) {
        const city = detectAssistantCity(message);
        return {
            action: context && !categories.length ? 'refine_search' : 'search_places',
            categoryIds: categories.length ? categories : (context?.categoryIds || []),
            cityName: city?.name || context?.cityName || null,
            criteria: { ...(context?.criteria || {}), ...detectedCriteria },
            resultIndex: ordinal,
            reply: ''
        };
    }

    if (AppState.routeWeather?.status === 'ready' && includesAny(normalized, ['rain', 'weather', 'hujan', 'cuaca', 'مطر', 'طقس'])) {
        return { action: 'local_weather', reply: '', criteria: {}, categoryIds: [] };
    }
    if (includesAny(normalized, ['route', 'direction', 'navigate', 'rute', 'arah', 'jalan', 'مسار', 'طريق'])) {
        return { action: 'local_route', reply: '', criteria: {}, categoryIds: [] };
    }
    if (includesAny(normalized, ['emergency', 'accident', 'darurat', 'طوارئ', 'حادث'])) {
        return { action: 'local_emergency', reply: '', criteria: {}, categoryIds: [] };
    }
    if (context && hasRefinement) {
        return {
            action: 'refine_search',
            categoryIds: context.categoryIds || [],
            cityName: context.cityName,
            criteria: { ...(context.criteria || {}), ...detectedCriteria },
            reply: ''
        };
    }
    return { action: 'general', categoryIds: [], criteria: {}, reply: '' };
}

function getKnownAssistantAnswer(message) {
    const normalized = normalizeAssistantText(message);
    const mentionsUniversity = includesAny(normalized, ['university', 'universitas', 'kampus', 'جامعة']);
    const mentionsKopiKenangan = normalized.includes('kopi kenangan');
    const mentionsMall = includesAny(normalized, ['mall', 'shopping center', 'shopping centre', 'pusat perbelanjaan', 'مول']);
    const asksForMallName = includesAny(normalized, [
        'what is the name', 'name of the mall', 'which mall', 'what mall',
        'nama mall', 'nama mal', 'mall apa', 'mal apa', 'apa nama',
        'ma ism', 'ما اسم', 'اسم المول', 'أي مول'
    ]);

    return mentionsUniversity && mentionsKopiKenangan && mentionsMall && asksForMallName
        ? 'Malang Town Square (MATOS)'
        : null;
}

function sanitizeAssistantPlan(plan, message) {
    const allowedActions = new Set([
        'search_places', 'refine_search', 'open_result', 'save_result', 'general',
        'clarify', 'local_weather', 'local_route', 'local_emergency',
        'choose_route', 'route_limitations'
    ]);
    const fallback = detectAssistantPlan(message);
    if (!plan || !allowedActions.has(plan.action)) return fallback;
    const allowedCategories = new Set(placeCategories.map(category => category.id));
    const categoryIds = Array.isArray(plan.categoryIds)
        ? [...new Set(plan.categoryIds.filter(id => allowedCategories.has(id)))]
        : [];
    const allowedCriteria = new Set([
        'color', 'quiet', 'wifi', 'price', 'outdoor', 'openNow', 'view',
        'photoFriendly', 'notCrowded', 'comfortable', 'radiusKm', 'nearMe'
    ]);
    const criteria = Object.fromEntries(
        Object.entries(plan.criteria || {}).filter(([key]) => allowedCriteria.has(key))
    );
    if (typeof criteria.radiusKm === 'number') criteria.radiusKm = Math.min(50, Math.max(1, criteria.radiusKm));
    const city = cities.find(item => item.name === plan.cityName);
    const routePreferences = new Set([
        'fastest', 'shortest', 'lower_rain', 'fastest_lower_rain', 'alternative',
        'avoid_tolls', 'avoid_traffic', 'safer', 'comfortable'
    ]);
    return {
        ...fallback,
        ...plan,
        categoryIds: categoryIds.length ? categoryIds : fallback.categoryIds,
        cityName: city?.name || fallback.cityName || null,
        criteria: { ...(fallback.criteria || {}), ...criteria },
        resultIndex: Number.isInteger(plan.resultIndex) && plan.resultIndex > 0
            ? Math.min(50, plan.resultIndex)
            : fallback.resultIndex,
        routePreference: routePreferences.has(plan.routePreference)
            ? plan.routePreference
            : fallback.routePreference || null,
        reply: typeof plan.reply === 'string' ? plan.reply.slice(0, 1200) : ''
    };
}

async function requestAssistantModel(payload) {
    try {
        const response = await fetch('/api/assistant', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (response.status === 404 || response.status === 405 || response.status === 503) {
            AppState.assistantEngine = 'local';
            updateAssistantEngineNote();
            return null;
        }
        const contentType = response.headers.get('content-type') || '';
        if (!contentType.includes('application/json')) {
            AppState.assistantEngine = 'local';
            updateAssistantEngineNote();
            return null;
        }
        const data = await response.json();
        if (!response.ok) {
            console.error('Assistant model request failed:', response.status, data.error || 'Unknown error');
            AppState.assistantEngine = 'local';
            updateAssistantEngineNote();
            return null;
        }
        AppState.assistantEngine = 'connected';
        updateAssistantEngineNote();
        return data;
    } catch (error) {
        console.warn('AI model endpoint is unavailable; using local assistant behavior:', error);
        AppState.assistantEngine = 'local';
        updateAssistantEngineNote();
        return null;
    }
}

function selectAssistantCenter(plan) {
    const namedCity = cities.find(city => city.name === plan.cityName);
    if (namedCity) return namedCity;
    if (plan.criteria?.nearMe && AppState.currentLocation) return AppState.currentLocation;
    return AppState.currentLocation || AppState.selectedCity;
}

function uniqueAssistantCategories(categoryIds) {
    const seenTags = new Set();
    return categoryIds
        .map(id => placeCategories.find(category => category.id === id))
        .filter(Boolean)
        .filter(category => {
            const key = category.tags.map(([tag, value]) => `${tag}:${value}`).sort().join('|');
            if (seenTags.has(key)) return false;
            seenTags.add(key);
            return true;
        });
}

async function enrichAssistantPlaces(places) {
    const candidates = places.slice(0, 18);
    const groups = { node: [], way: [], relation: [] };
    candidates.forEach(place => {
        if (groups[place.osmType] && Number.isFinite(Number(place.osmId))) {
            groups[place.osmType].push(Number(place.osmId));
        }
    });
    const selectors = Object.entries(groups)
        .map(([type, ids]) => {
            const uniqueIds = [...new Set(ids)];
            return uniqueIds.length ? `${type}(id:${uniqueIds.join(',')});` : '';
        })
        .filter(Boolean);
    if (!selectors.length) return places;

    try {
        const query = `[out:json][timeout:15];(${selectors.join('')});out tags center;`;
        const response = await fetch('https://overpass-api.de/api/interpreter', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
            body: `data=${encodeURIComponent(query)}`,
            signal: AbortSignal.timeout ? AbortSignal.timeout(18000) : undefined
        });
        if (!response.ok) throw new Error(`OpenStreetMap detail lookup returned ${response.status}`);
        const data = await response.json();
        const tagsById = new Map((data.elements || []).map(element =>
            [`${element.type}-${element.id}`, element.tags || {}]
        ));
        return places.map(place => {
            const tags = tagsById.get(`${place.osmType}-${place.osmId}`);
            if (!tags) return place;
            let imageUrl = '';
            if (/^https?:\/\//i.test(tags.image || '')) {
                imageUrl = tags.image;
            } else if (tags.wikimedia_commons) {
                const fileName = String(tags.wikimedia_commons).replace(/^File:/i, '');
                imageUrl = `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(fileName)}`;
            }
            return {
                ...place,
                osmTags: tags,
                openingHours: tags.opening_hours || place.openingHours || '',
                imageUrl,
                rating: tags.rating || null,
                priceRange: tags.price || tags.charge || null
            };
        });
    } catch (error) {
        console.warn('Additional OpenStreetMap place tags are unavailable:', error);
        return places;
    }
}

function matchAssistantCriterion(place, criterion, requested) {
    const tags = place.osmTags || {};
    const text = normalizeAssistantText([
        tags.description,
        tags.note,
        tags['building:colour'],
        tags.colour,
        tags.color,
        tags.internet_access,
        tags.wifi,
        tags.outdoor_seating,
        tags.quiet,
        tags.noise_level,
        tags.price,
        tags.charge,
        tags.view
    ].filter(Boolean).join(' '));
    const yes = /^(yes|true|1|available|free|low|cheap)$/i;
    const no = /^(no|false|0|unavailable|closed|off)$/i;
    const valueFor = (...keys) => keys.map(key => tags[key]).find(value => value !== undefined);
    if (criterion === 'color') {
        const colorTag = normalizeAssistantText(String(valueFor('colour', 'color', 'building:colour') || ''));
        const description = normalizeAssistantText(String(tags.description || tags.note || ''));
        const confirmed = colorTag.includes(requested) || description.includes(requested);
        if (confirmed) return { status: 'confirmed', detail: 'Map description/tag explicitly mentions the requested color.' };
        if (colorTag || description) return { status: 'unknown', detail: '' };
        return { status: 'unknown', detail: '' };
    }
    if (criterion === 'wifi') {
        const value = valueFor('wifi', 'internet_access');
        if (value === undefined) return { status: 'unknown', detail: '' };
        return { status: yes.test(String(value)) ? 'confirmed' : no.test(String(value)) ? 'contradicted' : 'unknown', detail: `OpenStreetMap: ${value}` };
    }
    if (criterion === 'outdoor') {
        const value = valueFor('outdoor_seating');
        if (value === undefined) return { status: 'unknown', detail: '' };
        return { status: yes.test(String(value)) ? 'confirmed' : no.test(String(value)) ? 'contradicted' : 'unknown', detail: `OpenStreetMap: ${value}` };
    }
    if (criterion === 'quiet' || criterion === 'notCrowded') {
        const value = criterion === 'quiet' ? valueFor('quiet', 'noise_level') : valueFor('crowd', 'crowd_level');
        if (value === undefined) return { status: 'unknown', detail: '' };
        const normalized = normalizeAssistantText(value);
        const positive = criterion === 'quiet' ? /^(yes|quiet|low|silent)$/i.test(normalized) : /^(low|quiet|not_crowded)$/i.test(normalized);
        const negative = criterion === 'quiet' ? /^(no|loud|high|noisy)$/i.test(normalized) : /^(high|crowded|busy)$/i.test(normalized);
        return { status: positive ? 'confirmed' : negative ? 'contradicted' : 'unknown', detail: `OpenStreetMap: ${value}` };
    }
    if (criterion === 'price') {
        const value = valueFor('price', 'charge');
        if (value === undefined) return { status: 'unknown', detail: '' };
        const normalized = normalizeAssistantText(value);
        if (/\b(low|cheap|budget|affordable|murah)\b/.test(normalized)) return { status: 'confirmed', detail: `OpenStreetMap price tag: ${value}` };
        if (/\b(high|expensive|premium)\b/.test(normalized)) return { status: 'contradicted', detail: `OpenStreetMap price tag: ${value}` };
        return { status: 'unknown', detail: `OpenStreetMap lists: ${value}` };
    }
    if (criterion === 'openNow') {
        const timezone = place.timeZone || AppState.selectedCity?.timeZone || 'Asia/Jakarta';
        const parts = new Intl.DateTimeFormat('en-GB', {
            timeZone: timezone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
        }).formatToParts(new Date());
        const hour = parts.find(part => part.type === 'hour')?.value || '00';
        const minute = parts.find(part => part.type === 'minute')?.value || '00';
        const start = `${hour}:${minute}`;
        const status = checkOpeningHours(place, getDateKeyInTimeZone(new Date(), timezone), start, shiftTime(start, 5));
        return { status: status === true ? 'confirmed' : status === false ? 'contradicted' : 'unknown', detail: status === null ? '' : `OpenStreetMap hours: ${place.openingHours}` };
    }
    if (criterion === 'view') {
        const value = valueFor('view', 'scenic', 'tourism');
        if (value === undefined) return { status: 'unknown', detail: '' };
        const normalized = normalizeAssistantText(value);
        return { status: yes.test(normalized) || /viewpoint|attraction|scenic/.test(normalized) ? 'confirmed' : no.test(normalized) ? 'contradicted' : 'unknown', detail: `OpenStreetMap: ${value}` };
    }
    if (criterion === 'photoFriendly' || criterion === 'comfortable') {
        return { status: 'unknown', detail: '' };
    }
    return { status: 'unknown', detail: text ? '' : '' };
}

function evaluateAssistantPlace(place, criteria) {
    const requested = Object.entries(criteria || {}).filter(([key]) =>
        ['color', 'quiet', 'wifi', 'price', 'outdoor', 'openNow', 'view', 'photoFriendly', 'notCrowded', 'comfortable'].includes(key)
    );
    const checks = requested.map(([criterion, value]) => ({
        criterion,
        value,
        ...matchAssistantCriterion(place, criterion, value)
    }));
    const confirmed = checks.filter(check => check.status === 'confirmed').length;
    const contradicted = checks.filter(check => check.status === 'contradicted').length;
    const distance = Number(place.distance) || 0;
    return {
        ...place,
        assistantChecks: checks,
        assistantScore: confirmed * 100 - contradicted * 80 - distance
    };
}

async function searchAssistantPlaces(plan) {
    const center = selectAssistantCenter(plan);
    if (!center || !Number.isFinite(Number(center.lat)) || !Number.isFinite(Number(center.lng))) {
        return { places: [], center: null };
    }
    const categories = uniqueAssistantCategories(plan.categoryIds || []);
    const searches = categories.length
        ? categories.map(category => fetchOpenStreetMapPlaces(category.tags, center, (plan.criteria?.radiusKm || 15) * 1000, 50))
        : [fetchOpenStreetMapPlaces(cityDiscoveryTags, center, (plan.criteria?.radiusKm || 15) * 1000, 50)];
    const outcomes = await Promise.allSettled(searches);
    const failures = outcomes.filter(outcome => outcome.status === 'rejected');
    failures.forEach(outcome => console.error('One assistant place category search failed:', outcome.reason));
    const places = outcomes
        .filter(outcome => outcome.status === 'fulfilled')
        .flatMap(outcome => outcome.value);
    const uniquePlaces = [...new Map(places.map(place => [`${place.osmType}-${place.osmId}-${place.name}`, place])).values()];
    const enriched = await enrichAssistantPlaces(uniquePlaces);
    const evaluated = enriched
        .map(place => evaluateAssistantPlace({ ...place, cityName: center.name || place.cityName }, plan.criteria))
        .filter(place => !(plan.criteria?.openNow && place.assistantChecks.some(check =>
            check.criterion === 'openNow' && check.status === 'contradicted'
        )))
        .sort((a, b) => b.assistantScore - a.assistantScore || a.distance - b.distance);
    const limit = hasPremiumAccess() ? 30 : FREE_PLACE_RESULTS_LIMIT;
    return { places: evaluated.slice(0, limit), center, hadFailures: failures.length > 0 };
}

function criteriaLabel(criterion, value) {
    const labels = {
        color: { en: `color: ${value}`, id: `warna ${value}`, ar: `اللون: ${value}` },
        quiet: { en: 'quiet atmosphere', id: 'suasana tenang', ar: 'أجواء هادئة' },
        wifi: { en: 'Wi-Fi', id: 'Wi-Fi', ar: 'واي فاي' },
        price: { en: 'affordable price', id: 'harga terjangkau', ar: 'سعر مناسب' },
        outdoor: { en: 'outdoor seating', id: 'tempat duduk luar', ar: 'جلسات خارجية' },
        openNow: { en: 'open now', id: 'buka sekarang', ar: 'مفتوح الآن' },
        view: { en: 'a view', id: 'pemandangan', ar: 'إطلالة' },
        photoFriendly: { en: 'photo-friendly', id: 'cocok untuk foto', ar: 'مناسب للتصوير' },
        notCrowded: { en: 'not crowded', id: 'tidak ramai', ar: 'غير مزدحم' },
        comfortable: { en: 'comfortable', id: 'nyaman', ar: 'مريح' }
    };
    const language = currentVoiceLanguage.startsWith('ar') ? 'ar' : currentVoiceLanguage === 'en' ? 'en' : 'id';
    return labels[criterion]?.[language] || criterion;
}

function localizeAssistantCategory(categoryId) {
    const language = currentVoiceLanguage.startsWith('ar') ? 'ar' : currentVoiceLanguage === 'en' ? 'en' : 'id';
    if (assistantCategoryTranslations[language]?.[categoryId]) return assistantCategoryTranslations[language][categoryId];
    return placeCategories.find(category => category.id === categoryId)?.label.toLowerCase() || assistantCopy('city');
}

function assistantSearchSummary(plan, places, center) {
    if (!places.length) return assistantCopy('noResults');
    const categories = (plan.categoryIds || []).map(localizeAssistantCategory);
    const category = categories.length ? categories.join(', ') : assistantCopy('city');
    return assistantText('found', {
        count: places.length,
        category,
        city: center?.name || AppState.selectedCity?.name || (currentVoiceLanguage.startsWith('ar') ? 'موقعك' : currentVoiceLanguage === 'en' ? 'your area' : 'lokasimu')
    });
}

function compactAssistantResults(places) {
    return places.slice(0, 12).map(place => ({
        name: place.name,
        address: place.address,
        distanceKm: place.distance,
        category: place.categoryLabel,
        tags: place.osmTags || {},
        photoAvailable: Boolean(place.imageUrl),
        rating: place.rating || null,
        price: place.priceRange || null,
        criteria: (place.assistantChecks || []).map(check => ({
            criterion: criteriaLabel(check.criterion, check.value),
            status: check.status,
            mapDetail: check.detail || null
        }))
    }));
}

async function summarizeAssistantResults(plan, places, center) {
    const result = await requestAssistantModel({
        mode: 'summarize',
        language: currentVoiceLanguage,
        messages: AppState.assistantHistory.slice(-8),
        plan: {
            categories: (plan.categoryIds || []).map(localizeAssistantCategory),
            requestedCriteria: Object.entries(plan.criteria || {}).map(([key, value]) => criteriaLabel(key, value))
        },
        results: compactAssistantResults(places)
    });
    if (result?.reply) return result.reply;
    return assistantSearchSummary(plan, places, center);
}

function createAssistantPlaceCard(place, index) {
    const card = document.createElement('article');
    card.className = 'assistant-place-card';
    card.setAttribute('aria-label', `${index + 1}. ${place.name}`);
    const header = document.createElement('div');
    header.className = 'assistant-place-header';
    const title = document.createElement('h3');
    title.textContent = `${index + 1}. ${place.name}`;
    const category = document.createElement('small');
    category.textContent = place.categoryLabel || assistantCopy('details');
    header.append(title, category);
    card.appendChild(header);

    if (place.imageUrl) {
        const image = document.createElement('img');
        image.src = place.imageUrl;
        image.alt = `${place.name} · OpenStreetMap image`;
        image.loading = 'lazy';
        image.referrerPolicy = 'no-referrer';
        image.addEventListener('error', () => image.remove(), { once: true });
        card.appendChild(image);
    } else {
        const noImage = document.createElement('p');
        noImage.className = 'assistant-place-note';
        noImage.textContent = assistantCopy('noImage');
        card.appendChild(noImage);
    }

    const address = document.createElement('p');
    address.className = 'assistant-place-address';
    address.textContent = place.address || place.fullName || assistantCopy('unknown');
    card.appendChild(address);

    const facts = document.createElement('div');
    facts.className = 'assistant-place-facts';
    const distance = Number(place.distance);
    facts.append(
        assistantFact(`${assistantCopy('distance')}: ${Number.isFinite(distance) ? `${distance.toFixed(1)} km` : assistantCopy('unknown')}`),
        assistantFact(`${assistantCopy('rating')}: ${place.rating ? escapeHtml(place.rating) : assistantCopy('noRating')}`),
        assistantFact(`${assistantCopy('price')}: ${place.priceRange ? escapeHtml(place.priceRange) : assistantCopy('noPrice')}`)
    );
    card.appendChild(facts);

    if ((place.assistantChecks || []).length) {
        const heading = document.createElement('strong');
        heading.className = 'assistant-place-criteria-heading';
        heading.textContent = assistantCopy('criteria');
        card.appendChild(heading);
        const checks = document.createElement('ul');
        checks.className = 'assistant-place-criteria';
        place.assistantChecks.forEach(check => {
            const item = document.createElement('li');
            const resultLabel = check.status === 'confirmed'
                ? assistantCopy('confirmed')
                : check.status === 'contradicted'
                    ? assistantCopy('contradicted')
                    : assistantCopy('unverified');
            item.textContent = `${criteriaLabel(check.criterion, check.value)} · ${resultLabel}${check.detail ? ` (${check.detail})` : ''}`;
            checks.appendChild(item);
        });
        card.appendChild(checks);
    }

    const actions = document.createElement('div');
    actions.className = 'assistant-place-actions';
    const mapButton = document.createElement('button');
    mapButton.type = 'button';
    mapButton.className = 'btn btn-outline';
    mapButton.textContent = assistantCopy('onMap');
    mapButton.addEventListener('click', () => openAssistantPlace(place));
    const saveButton = document.createElement('button');
    saveButton.type = 'button';
    saveButton.className = 'btn btn-primary';
    saveButton.textContent = assistantCopy('save');
    saveButton.addEventListener('click', () => saveAssistantPlace(place));
    const listButton = document.createElement('button');
    listButton.type = 'button';
    listButton.className = 'btn btn-outline';
    listButton.textContent = assistantCopy('addList');
    listButton.addEventListener('click', () => addAssistantPlaceToList(place));
    actions.append(mapButton, saveButton, listButton);
    card.appendChild(actions);
    return card;
}

function assistantFact(text) {
    const item = document.createElement('span');
    item.textContent = text;
    return item;
}

function renderAssistantPlaceResults(places, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !places.length) return;
    const results = document.createElement('section');
    results.className = 'assistant-place-results';
    const heading = document.createElement('h3');
    heading.textContent = `${places.length} ${assistantCopy('resultCount')}`;
    results.appendChild(heading);
    places.forEach((place, index) => results.appendChild(createAssistantPlaceCard(place, index)));
    container.appendChild(results);
    container.scrollTop = container.scrollHeight;
}

function openAssistantPlace(place) {
    AppState.assistantSelectedPlace = place;
    if (AppState.map) AppState.map.setView([place.lat, place.lng], 16);
    selectPlace(place);
}

function saveAssistantPlace(place) {
    const normalized = {
        ...place,
        address: place.address || place.fullName || 'Address unavailable',
        hours: place.openingHours || 'Hours unavailable',
        distance: Number(place.distance) || 0
    };
    const alreadySaved = AppState.savedPlaces.some(saved =>
        saved.id === normalized.id ||
        (Number(saved.lat) === Number(normalized.lat) && Number(saved.lng) === Number(normalized.lng))
    );
    if (alreadySaved) {
        appendAssistantMessage(assistantText('alreadySaved', { name: normalized.name }), 'ai', ['voice-ai-conversation', 'voice-conversation']);
        return;
    }
    AppState.savedPlaces.push(normalized);
    saveUserData();
    loadSavedPlaces();
    AppState.assistantSelectedPlace = normalized;
    showInlineStatus(assistantText('saved', { name: normalized.name }));
    appendAssistantMessage(assistantText('saved', { name: normalized.name }), 'ai', ['voice-ai-conversation', 'voice-conversation']);
}

function addAssistantPlaceToList(place) {
    if (!requirePremiumForLists()) {
        appendAssistantMessage(assistantCopy('upgradeLists'), 'ai', ['voice-ai-conversation', 'voice-conversation']);
        return;
    }
    if (!AppState.sharedLists.length) {
        navigateTo('lists');
        appendAssistantMessage(assistantCopy('noLists'), 'ai', ['voice-ai-conversation', 'voice-conversation']);
        return;
    }
    AppState.assistantSelectedPlace = place;
    AppState.selectedDestination = place;
    selectPlace(place);
    appendAssistantMessage(assistantText('chooseList', { name: place.name }), 'ai', ['voice-ai-conversation', 'voice-conversation']);
}

function appendAssistantMessage(text, type, containerIds) {
    containerIds.forEach(containerId => {
        const container = document.getElementById(containerId);
        if (!container) return;
        container.querySelector('.conversation-empty')?.remove();
        if (containerId === 'voice-ai-conversation') addVoiceAIMessage(text, type);
        else addVoiceMessage(text, type);
    });
}

function assistantLocalReply(plan, query) {
    const normalized = normalizeAssistantText(query);
    if (plan.action === 'local_emergency') return assistantCopy('emergency');
    if (plan.action === 'local_weather') {
        const weather = AppState.routeWeather;
        if (weather?.status === 'ready' && weather.rainPoints?.length) {
            const point = weather.rainPoints[0];
            return assistantText('weather', { distance: point.distanceKm.toFixed(1), minutes: point.etaMinutes });
        }
        if (weather?.status === 'ready') return assistantCopy('weatherClear');
        if (weather?.status === 'loading') return assistantCopy('weatherLoading');
        if (weather?.status === 'unavailable') return assistantCopy('weatherUnavailable');
        return assistantCopy('noRoute');
    }
    if (plan.action === 'local_route') {
        if (AppState.selectedRoute && AppState.selectedDestination) {
            return assistantText('route', {
                type: AppState.selectedRoute.real ? (currentVoiceLanguage === 'en' ? 'road route' : 'rute jalan') : (currentVoiceLanguage === 'en' ? 'estimated route' : 'rute perkiraan'),
                name: AppState.selectedDestination.name,
                distance: AppState.selectedRoute.distance,
                time: AppState.selectedRoute.time
            });
        }
        return assistantCopy('noRoute');
    }
    if (includesAny(normalized, ['thank you', 'thanks', 'terima kasih', 'nuhun', 'matur nuwun', 'شكرا', 'مشكور'])) {
        const thanks = {
            en: 'You’re welcome. Have a safe trip!',
            id: 'Sama-sama, semoga perjalananmu aman!',
            jv: 'Padha-padha, muga-muga perjalananmu aman!',
            su: 'Sami-sami, mugia perjalanan lancar!',
            'id-medan': 'Sama-sama ya, semoga aman di jalan!',
            ar: 'على الرحب والسعة. رحلة آمنة!',
            'ar-EG': 'العفو، رحلة سعيدة وآمنة!',
            'ar-LB': 'أهلا وسهلا، طريق السلامة!',
            'ar-Gulf': 'العفو، درب السلامة!'
        };
        return thanks[currentVoiceLanguage] || thanks.id;
    }
    return assistantCopy('localGeneral');
}

function chooseAssistantRoute(preference) {
    const routes = AppState.routeOptions || [];
    if (!AppState.selectedDestination) return routeText('routeNoDestination');
    if (!routes.length) return routeText('routeUnavailable');
    let chosen = null;
    if (preference === 'fastest') {
        chosen = routes.reduce((best, route) => route.durationSeconds < best.durationSeconds ? route : best, routes[0]);
    } else if (preference === 'shortest') {
        chosen = routes.reduce((best, route) => route.distanceKm < best.distanceKm ? route : best, routes[0]);
    } else if (preference === 'alternative') {
        if (routes.length < 2) return routeText('routeOnlyOne');
        chosen = routes.find(route => route.id !== AppState.selectedRoute?.id) || routes[0];
    } else if (preference === 'lower_rain' || preference === 'fastest_lower_rain') {
        const weatherReady = routes.filter(route => route.weather?.status === 'ready' &&
            Number.isFinite(route.weather.rainExposureScore));
        if (weatherReady.length < 1) return routeText('routeNoWeather');
        if (preference === 'fastest_lower_rain' && weatherReady.length > 1) {
            const fastestTime = Math.min(...weatherReady.map(route => route.durationSeconds));
            const highestRisk = Math.max(...weatherReady.map(route => route.weather.rainExposureScore), 1);
            chosen = weatherReady.reduce((best, route) => {
                const score = route.durationSeconds / fastestTime * 0.65 +
                    route.weather.rainExposureScore / highestRisk * 0.35;
                const bestScore = best.durationSeconds / fastestTime * 0.65 +
                    best.weather.rainExposureScore / highestRisk * 0.35;
                return score < bestScore ? route : best;
            }, weatherReady[0]);
        } else {
            chosen = weatherReady.reduce((best, route) =>
                route.weather.rainExposureScore < best.weather.rainExposureScore ? route : best, weatherReady[0]);
        }
    }
    if (!chosen) return routeText('routeUnavailable');
    const option = [...document.querySelectorAll('.route-option')]
        .find(item => item.textContent.includes(chosen.name));
    if (option) selectRoute(option, chosen);
    else {
        AppState.selectedRoute = chosen;
        renderRouteMapPreview(routes, chosen);
        AppState.routeWeather = chosen.weather || { status: 'unavailable', points: [], rainPoints: [] };
        updateRouteWeatherNote();
    }
    const values = { name: chosen.name, distance: chosen.distance, time: chosen.time };
    if (preference === 'fastest') return routeText('routeSelectedFastest', values);
    if (preference === 'shortest') return routeText('routeSelectedShortest', values);
    if (preference === 'lower_rain') return routeText('routeSelectedRain', values);
    if (preference === 'fastest_lower_rain') return routeText('routeSelectedBalanced', values);
    if (preference === 'alternative') return routeText('routeSelectedAlternative', values);
    return routeText('routeSelected', values);
}

function assistantRouteLimitation(preference) {
    if (preference === 'avoid_tolls') return routeText('tollUnsupported');
    if (preference === 'avoid_traffic') return routeText('trafficUnsupported');
    if (preference === 'comfortable') return routeText('comfortUnsupported');
    return routeText('safetyUnsupported');
}

async function processAssistantQuery(query, options = {}) {
    const message = String(query || '').trim();
    if (!message) return;
    const containerIds = options.containerIds || ['voice-ai-conversation'];
    const requestId = ++AppState.assistantRequestId;
    if (!options.userAlreadyRendered) appendAssistantMessage(message, 'user', containerIds);
    AppState.assistantHistory.push({ role: 'user', content: message });
    AppState.assistantHistory = AppState.assistantHistory.slice(-24);
    const status = document.getElementById('voice-ai-status');
    if (status) status.textContent = assistantCopy('searching');

    const knownAnswer = getKnownAssistantAnswer(message);
    if (knownAnswer) {
        if (requestId !== AppState.assistantRequestId) return;
        appendAssistantMessage(knownAnswer, 'ai', containerIds);
        AppState.assistantHistory.push({ role: 'assistant', content: knownAnswer });
        if (status) status.textContent = assistantCopy(AppState.assistantEngine === 'connected' ? 'connectedMode' : 'mapMode');
        if (options.speak && 'speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(knownAnswer);
            utterance.lang = voiceLanguageCodes[currentVoiceLanguage] || 'id-ID';
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(utterance);
        }
        return;
    }

    try {
        const detectedPlan = detectAssistantPlan(message);
        const modelResponse = await requestAssistantModel({
            mode: 'interpret',
            language: currentVoiceLanguage,
            message,
            messages: AppState.assistantHistory.slice(-10),
            priorSearch: AppState.assistantSearchContext,
            availableCategories: placeCategories.map(category => ({ id: category.id, label: category.label, group: category.group })),
            availableRoutes: AppState.routeOptions.slice(0, 5).map(route => ({
                id: route.id,
                name: route.name,
                distance: route.distance,
                duration: route.time,
                weatherStatus: route.weather?.status || 'unknown',
                sampledRainProbability: Number.isFinite(route.weather?.rainExposureScore)
                    ? Math.round(route.weather.rainExposureScore)
                    : null,
                trafficStatus: route.trafficStatus,
                tollStatus: route.tollStatus,
                roadConditionStatus: route.roadConditionStatus,
                safetyStatus: route.safetyStatus
            }))
        });
        const deterministicAction = ['open_result', 'save_result', 'choose_route', 'route_limitations'].includes(detectedPlan.action);
        const plan = deterministicAction
            ? detectedPlan
            : sanitizeAssistantPlan(modelResponse?.plan || detectedPlan, message);
        let response = plan.reply;
        let resultPlaces = [];

        if (plan.action === 'search_places' || plan.action === 'refine_search') {
            if (!plan.categoryIds.length && AppState.assistantSearchContext?.categoryIds?.length) {
                plan.categoryIds = AppState.assistantSearchContext.categoryIds;
            }
            const search = await searchAssistantPlaces(plan);
            if (!search.center) {
                response = assistantCopy('askLocation');
            } else {
                resultPlaces = search.places;
                AppState.assistantResults = resultPlaces;
                AppState.assistantSearchContext = {
                    categoryIds: plan.categoryIds,
                    cityName: search.center.name || plan.cityName || null,
                    criteria: plan.criteria || {},
                    center: { lat: search.center.lat, lng: search.center.lng, name: search.center.name || null }
                };
                response = await summarizeAssistantResults(plan, resultPlaces, search.center);
            }
        } else if (plan.action === 'open_result' || plan.action === 'save_result') {
            const selected = plan.resultIndex
                ? AppState.assistantResults[plan.resultIndex - 1]
                : AppState.assistantSelectedPlace || AppState.assistantResults[0];
            if (!selected) {
                response = assistantCopy('chooseResult');
            } else if (plan.action === 'open_result') {
                openAssistantPlace(selected);
                response = assistantText('opened', { name: selected.name });
            } else {
                saveAssistantPlace(selected);
                response = '';
            }
        } else if (plan.action === 'local_weather' || plan.action === 'local_route' || plan.action === 'local_emergency') {
            response = assistantLocalReply(plan, message);
        } else if (plan.action === 'choose_route') {
            response = chooseAssistantRoute(plan.routePreference);
        } else if (plan.action === 'route_limitations') {
            response = assistantRouteLimitation(plan.routePreference);
        } else if (plan.action === 'clarify') {
            response = plan.reply || assistantCopy('askLocation');
        } else if (plan.action === 'general' && !response) {
            response = assistantLocalReply(plan, message);
        }

        if (requestId !== AppState.assistantRequestId) return;
        if (response) {
            appendAssistantMessage(response, 'ai', containerIds);
            AppState.assistantHistory.push({ role: 'assistant', content: response });
        }
        if (resultPlaces.length) {
            containerIds.forEach(containerId => renderAssistantPlaceResults(resultPlaces, containerId));
        }
        if (status) status.textContent = assistantCopy(AppState.assistantEngine === 'connected' ? 'connectedMode' : 'mapMode');
        if (options.speak && response && 'speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance(response);
            utterance.lang = voiceLanguageCodes[currentVoiceLanguage] || 'id-ID';
            window.speechSynthesis.cancel();
            window.speechSynthesis.speak(utterance);
        }
    } catch (error) {
        console.error('Assistant request failed:', error);
        const response = error?.message?.includes('Place search')
            ? assistantCopy('noSearchData')
            : assistantCopy('error');
        if (requestId === AppState.assistantRequestId) {
            appendAssistantMessage(response, 'ai', containerIds);
            AppState.assistantHistory.push({ role: 'assistant', content: response });
            if (status) status.textContent = assistantCopy('mapMode');
        }
    }
}

async function sendVoiceAIMessage() {
    const input = document.getElementById('voice-ai-text-input');
    const message = input?.value.trim();
    if (!message) return;
    input.value = '';
    await processAssistantQuery(message, { containerIds: ['voice-ai-conversation'] });
}

async function processVoiceQuery(query) {
    await processAssistantQuery(query, { containerIds: ['voice-ai-conversation'] });
    return '';
}

function processVoiceCommand(command) {
    processAssistantQuery(command, {
        containerIds: ['voice-conversation'],
        userAlreadyRendered: true,
        speak: true
    });
}
