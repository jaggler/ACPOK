export interface Ward {
  name: string;
}

export interface Constituency {
  name: string;
  wards: Ward[];
}

export interface County {
  name: string;
  constituencies: Constituency[];
}

export const kenyanCounties: County[] = [
  {
    name: "Baringo County",
    constituencies: [
      {
        name: "Baringo Central",
        wards: [
          { name: "Ewalel/Chapchap" },
          { name: "Kabarnet" },
          { name: "Kapropita" },
          { name: "Sacho" },
          { name: "Tenges" }
        ]
      },
      {
        name: "Baringo North",
        wards: [
          { name: "Bartabwa" },
          {name: "Barwessa" },
          { name: "Kabartonjo" },
          { name: "Saimo/Kipsaraman" },
          { name: "Saimo/Soi" }
        ]
      },
      {
        name: "Baringo South",
        wards: [
          { name: "Ilchamus" },
          { name: "Marigat" },
          { name: "Mochongoi" },
          { name: "Mukutani" }
        ]
      },
      {
        name: "Eldama Ravine",
        wards: [
          { name: "Koibatek" },
          { name: "Lembus" },
          { name: "Lembus Kwen" },
          { name: "Lembus/Perkerra" },
          { name: "Mumberes/Maji Mazuri"},
          { name: "Ravine" }
        ]
      },
      {
        name: "Mogotio",
        wards: [
          { name: "Emining" },
          { name: "Kisanana" },
          { name: "Mogotio" }
        ]
      },
      {
        name: "Tiaty",
        wards: [
          {name: "Churo/Amaya"},
          { name: "Kolowa" },
          { name: "Loiyamorock" },
          { name: "Ribkwo" },
          { name: "Silale" },
          { name: "Tangulbei/Korossi" },
          { name: "Tirioko" }
        ]
      }
    ]
  },
  {
    name: "Bomet County",
    constituencies: [
      {
        name: "Bomet Central",
        wards: [
          { name: "Chesoen" },
          { name: "Mutarakwa" },
          { name: "Ndaraweta" },
          { name: "Silibwet Township" },
          { name: "Singorwet" }
        ]
      },
      {
        name: "Bomet East",
        wards: [
          { name: "Chemaner" },
          { name: "Kembu" },
          { name: "Kipreres" },
          { name: "Longisa" },
          { name: "Merigi" }
        ]
      },
      {
        name: "Chepalungu",
        wards: [
          { name: "Chebunyo" },
          { name: "Kong'asis" },
          { name: "Nyangores" },
          { name: "Sigor" },  
          { name: "Siongiroi" }
        ]
      },
      {
        name: "Konoin",
        wards: [
          { name: "Boito" },
          { name: "Chepchabas" },
          { name: "Embomos" },
          { name: "Kimulot" },
          { name: "Mogogosiek" }
          
        ]
      },
      {
        name: "Sotik",
        wards: [
          { name: "Chemagel" },
          { name: "Kapletundo" },
          { name: "Kipsonoi" },
          { name: "Ndanai/Abosi" },
          { name: "Rongena/Manaret" }
        ]
      }
    ]
  },
  {
    name: "Bungoma County",
    constituencies: [
      {
        name: "Bumula",
        wards: [
          { name: "Bumula" },
          { name: "Kabula" },
          { name: "Khasoko" },
          { name: "Kimaeti" },
          { name: "Siboti" },
          { name: "South Bukusu" },
          { name: "West Bukusu" }
        ]
      },
      {
        name: "Kabuchai",
        wards: [
          { name: "Bwake/Luuya" },
          { name: "Kabuchai/Chwele" },
          { name: "Mukuyuni" },
          { name: "West Nalondo" }
        ]
      },
      {
        name: "Kanduyi",
        wards: [
          { name: "Bukembe East" },
          { name: "Bukembe West"},
          { name: "East Sang'alo" },
          { name: "Khalaba" },
          { name: "Marakaru/Tuuti" },
          { name: "Musikoma" },
          { name: "Township" },
          { name: "West Sang'alo" }
        ]
      },
      {
        name: "Kimilili",
        wards: [
          { name: "Kamukuywa" },
          { name: "Kibingei" },
          { name: "Kimilili" },
          { name: "Maeni" }
        ]
      },
      {
        name: "Mt Elgon",
        wards: [
          { name: "Cheptais" },
          { name: "Chepyuk" },
          { name: "Chesikaki" },
          { name: "Elgon" },
          { name: "Kapkateny" },
          { name: "Kaptama" }
        ]
      },
      {
        name: "Sirisia",
        wards: [
          { name: "Lwandanyi" },
          { name: "Malakisi/South Kulisiru" },
          { name: "Namwela" }
        ]
      },
      {
        name: "Tongaren",
        wards: [
          { name: "Mbakalo" },
          { name: "Milima" },
          { name: "Natiri/Kabuyefwe" },
          { name: "Ndalu/Tabani" },
          { name: "Soysambu/Mitua" },
          { name: "Tongaren" }
        ]
      },
      {
        name: "Webuye East",
        wards: [
          { name: "Maraka" },
          { name: "Mihuu" },
          { name: "Ndivisi" }
        ]
      },
      {
        name: "Webuye West",
        wards: [
          { name: "Bokoli" },
          { name: "Matulo" },
          { name: "Misikhu" },
          { name: "Sitikho" }
        ]
      },
    ]
  },
  {
    name: "Busia County",
    constituencies: [
      {
        name: "Budalangi",
        wards: [
          { name: "Bunyala Central" },
          { name: "Bunyala North" },
          { name: "Bunyala South" },
          { name: "Bunyala West" }
        ]
      },
      {
        name: "Butula",
        wards: [
          { name: "Elugulu" },
          { name: "Kingandole" },
          { name: "Marachi Central" },
          { name: "Marachi East" },
          { name: "Marachi North" },
          { name: "Marachi West" }
        ]
      },
      {
        name: "Funyula",
        wards: [
          { name: "Ageng'a Nanguba" },
          { name: "Bwiri" },
          { name: "Namboboto Nambuku" },
          { name: "Nangina" }
        ]
      },
      {
        name: "Matayos",
        wards: [
          { name: "Bukhayo west" },
          { name: "Burumba" },
          { name: "Busibwabo" },
          { name: "Matayos South" },
          { name: "Mayenje" }
        ]
      },
      {
        name: "Nambale",
        wards: [
          { name: "Bukhayo Central" },
          { name: "Bukhayo East" },
          { name: "Bukhayo North/Waltsi" },
          { name: "Nambale Township" }
        ]
      },
      {
        name: "Teso North",
        wards: [
          { name: "Ang'urai East" },
          { name: "Ang'urai North" },
          { name: "Ang'urai South" },
          { name: "Malaba Central" },
          { name: "Malaba North" },
          { name: "Malaba South" }
        ]
      },
      {
        name: "Teso South",
        wards: [
          { name: "Amukura Central" },
          { name: "Amukura East" },
          { name: "Amukura West" },
          { name: "Ang'orom" },
          { name: "Chakol North" },
          { name: "Chakol South" } 
        ]
      }
    ]
  },
  {
    name: "Elgeyo-Marakwet County",
    constituencies: [
      {
        name: "Keiyo North",
        wards: [
          { name: "Emsoo" },
          { name: "Kamariny" },
          { name: "Kapchemutwa" },
          { name: "Tambach" }
        ]
      },
      {
        name: "Keiyo South",
        wards: [
          { name: "Chepkorio" },
          { name: "Kabiemit" },
          { name: "Kaptarakwa" },
          { name: "Metkei" },
          { name: "Soy North" },
          { name: "Soy South" }
        ]
      },
      {
        name: "Marakwet East",
        wards: [
          { name: "Embobut/Embulot" },
          { name: "Endo" },
          { name: "Kapyego" },
          { name: "Sambirir" }
        ]
      },
      {
        name: "Marakwet West",
        wards: [
          { name: "Arror" },
          { name: "Cherang'any/Chebororwa" },
          { name: "Kapsowar" },
          { name: "Lelan" },
          { name: "Moiben/Kuserwo" },
          { name: "Sengwer" }
        ]
      }
    ]
  },
  {
    name: "Embu County",
    constituencies: [
      {
        name: "Manyatta ",
        wards: [
          { name: "Gaturi South" },
          { name: "Kirimari" },
          { name: "Kithimu" },
          { name: "Mbeti North" },
          { name: "Nginda" },
          { name: "Ruguru/Ngandori" }
        ]
      },
      {
        name: "Mbeere North",
        wards: [
          { name: "Evurore" },
          { name: "Muminji" },
          { name: "Nthawa" }
        ]
      },
      {
        name: "Mbeere South",
        wards: [
          { name: "Kiambere" },
          { name: "Makima" },
          { name: "Mavuria" },
          { name: "Mbeti South" },
          { name: "Mwea" }
        ]
      },
      {
        name: "Runyenjes",
        wards: [
          { name: "Central Ward" },
          { name: "Gaturi North" },
          { name: "Kagaari North" },
          { name: "Kaagari South" },
          { name: "Kyeni North" },
          { name: "Kyeni South" }
        ]
      }
    ]
  },
  {
    name: "Garissa County",
    constituencies: [
      {
        name: "Balambala",
        wards: [
          { name: "Balambala" },
          { name: "Danyere" },
          { name: "Jara Jara" },
          { name: "Saka" },
          { name: "Sankuri" }
        ]
      },
      {
        name: "Dadaab",
        wards: [
          { name: "Abakaile" },
          { name: "Dadaab" },
          { name: "Damajale" },
          { name: "Dertu" },
          { name: "Labasigale" },
          { name: "Liboi" }
        ]
      },
      {
        name: "Fafi",
        wards: [
          { name: "Bura" },
          { name: "Dekaharia" },
          { name: "Fafi" },
          { name: "Jarajila" },
          { name: "Nanighi" }
        ]
      },
      {
        name: "Garissa Township",
        wards: [
          { name: "Galbet" },
          { name: "Iftin" },
          { name: "Township" },
          { name: "Waberi" }
        ]
      },
      {
        name: "Ijara",
        wards: [
          { name: "Hulugho" },
          { name: "Ijara" },
          { name: "Masalani" },
          { name: "Sangailu" }
        ]
      },
      {
        name: "Lagdera",
        wards: [
          { name: "Baraki" },
          { name: "Benane" },
          { name: "Goreale" },
          { name: "Maalimin" },
          { name: "Modogashe" },
          { name: "Sabena" }
        ]
      }
    ]
  },
  {
    name: "Homa Bay County",
    constituencies: [
      {
        name: "Homa Bay Town",
        wards: [
          { name: "Homa Bay Arujo" },
          { name: "Homa Bay Central" },
          { name: "Homa Bay East" },
          { name: "Homa Bay West" }
        ]
      },
      {
        name: "Kabondo Kasipul",
        wards: [
          { name: "Kabondo East" },
          { name: "Kabondo West" },
          { name: "Kojwach" },
          { name: "Kokwanyo/Kakelo" }
          
        ]
      },
      {
        name: "Karachuonyo",
        wards: [
          { name: "Central" },
          { name: "Kanyaluo" },
          { name: "Kendu Bay Town" },
          { name: "Kibiri" },
          { name: "North Karachuonyo" },
          { name: "Wangchieng" },
          { name: "West Karachuonyo" }
        ]
      },
      {
        name: "Kasipul",
        wards: [
          { name: "Central Kasipul" },
          { name: "East Kamagak" },
          { name: "South Kasipul" },
          { name: "West Kamagak" },
          { name: "West Kasipul" }
        ]
      },
      {
        name: "Ndhiwa",
        wards: [
          { name: "Kabuoch North" },
          { name: "Kabuoch South/Pala" },
          { name: "Kanyadoto" },
          { name: "Kanyamwa Kologi" },
          { name: "Kanyamwa Kosewe" },
          { name: "Kanyikela" },
          { name: "Kwabwai" }
        ]
      },
      {
        name: "Rangwe",
        wards: [
          { name: "East Gem" },
          { name: "Kagan" },
          { name: "Kochia" },
          { name: "West Gem" }
        ]
      },
      {
        name: "Suba North",
        wards: [
          { name: "Gembe" },
          { name: "Kasgunga" },
          { name: "Lambwe" },
          { name: "Mfangano Island" },
          { name: "Rusinga Island" }
        ]
      },
      {
        name: "Suba South",
        wards: [
          { name: "Gwassi North" },
          { name: "Gwassi South" },
          { name: "Kaksingri West" },
          { name: "Ruma-kaksingri" }
        ]
      }
    ]
  },
  {
    name: "Isiolo County",
    constituencies: [
      {
        name: "Isiolo North",
        wards: [
          { name: "Bulla Pesa" },
          { name: "Burat" },
          { name: "Chari" },
          { name: "Cherab" },
          { name: "Ngare Mara" },
          { name: "Oldo/Nyiro" },
          { name: "Wabera" }
        ]
      },
      {
        name: "Isiolo South",
        wards: [
          { name: "Garba Tulla" },
          { name: "Kinna" },
          { name: "Sericho" }
        ]
      }
    ]
  },
  {
    name: "Kajiado County",
    constituencies: [
      {
        name: "Kajiado Central",
        wards: [
          { name: "Dalalekutuk" },
          { name: "Ildamat" },
          { name: "Matapato North" },
          { name: "Matapato South" },
          { name: "Purko" }
        ]
      },
      {
        name: "Kajiado East",
        wards: [
          { name: "Imaroro" },
          { name: "Kaputiei North" },
          { name: "Kenyawa-Poka" },
          { name: "Kitengela" },
          { name: "Oloosirkon/Sholinke" }
        ]
      },
      {
        name: "Kajiado North",
        wards: [
          { name: "Ngong" },
          { name: "Nkaimurunya" },
          { name: "Olkeri" },
          { name: "Oloolua" },
          { name: "Ongata Rongai" }
        ]
      },
      {
        name: "Kajiado South",
        wards: [
          { name: "Entonet/Lenkism" },
          { name: "Kimana" },
          { name: "Kuku" },
          { name: "Mbirikani/Eselenkei" },
          { name: "Rombo" } 
        ]
      },
      {
        name: "Kajiado West",
        wards: [
          { name: "Ewuaso Oo Nkidong'i" },
          { name: "Iloodokilani" },
          { name: "Keekonyokie" },
          { name: "Magadi" },
          { name: "Mosiro" }
        ]
      }
    ]
  },
  {
    name: "Kakamega County",
    constituencies: [
      {
        name: "Butere",
        wards: [
          { name: "Marama Central" },
          { name: "Marama North" },
          { name: "Marama South" },
          { name: "Marama West" },
          { name: "Marenyo-shianda" }
        ]
      },
      {
        name: "Ikolomani",
        wards: [
          { name: "Idakho Central" },
          { name: "Idakho East" },
          { name: "Idakho North" },
          { name: "Idakho South" }
        ]
      },
      {
        name: "Khwisero",
        wards: [
          { name: "Kisa Central" },
          { name: "Kisa East" },
          { name: "Kisa North" },
          { name: "Kisa West" }
        ]
      },
      {
        name: "Likuyani",
        wards: [
          { name: "Kongoni" },
          { name: "Likuyani" },
          { name: "Nzoia" },
          { name: "Sango" },
          { name: "Sinoko" }
        ]
      },
      {
        name: "Lugari",
        wards: [
          { name: "Chekalini" },
          { name: "Chevaywa" },
          { name: "Lugari" },
          { name: "Lumakanda" },
          { name: "Lwandeti" },
          { name: "Mautuma" } 
        ]
      },
      {
        name: "Lurambi",
        wards: [
          { name: "Butsotso Central" },
          { name: "Butsotso East" },
          { name: "Butsotso South" },
          { name: "Mahiakalo" },
          { name: "Sheywe" },
          { name: "Shirere" }
        ]
      },
      {
        name: "Malava",
        wards: [
          { name: "Butali/Chegulo" },
          { name: "Chemuche" },
          { name: "East Kabras" },
          { name: "Manda-Shivanga" },
          { name: "Shirugu-Mugai" },
          { name: "South Kabras" },
          { name: "West Kabras" }
        ]
      },
      {
        name: "Matungu",
        wards: [
          { name: "Khalaba" },
          { name: "Kholera" },
          { name: "Koyonzo" },
          { name: "Mayoni" },
          { name: "Namamali" }
        ]
      },
      {
        name: "Mumias East",
        wards: [
          { name: "East Wanga" },
          { name: "Lusheya/Lubinu" },
          { name: "Malaha/Isongo/Makunga" }
        ]
      },
      {
        name: "Mumias West",
        wards: [
          { name: "Etenje" },
          { name: "Mumias Central" },
          { name: "Mumias North" },
          { name: "Musanda" }
        ]
      },
      {
        name: "Navakholo",
        wards: [
          { name: "Bunyala Central" },
          { name: "Bunyala East" },
          { name: "Bunyala West" },
          { name: "Ingostse-Mathia" },
          { name: "Shinoyi-Shikomari-Esumeyia" }
        ]
      },
      {
        name: "Shinyalu",
        wards: [
          { name: "Isukha Central" },
          { name: "Isukha East" },
          { name: "Isukha North" },
          { name: "Isukha South" },
          { name: "Isukha West" },
          { name: "Murhanda" }
        ]
      }
    ]
  },
  {
    name: "Kericho County",
    constituencies: [
      {
        name: "Ainamoi",
        wards: [
          { name: "Ainamoi" },
          { name: "Kapkugerwet" },
          { name: "Kapsaos" },
          { name: "Kapsoit" },
          { name: "Kipchebor" },
          { name: "Kipchimchim" }
        ]
      },
      {
        name: "Belgut",
        wards: [
          { name: "Chaik" },
          { name: "Cheptororiet/Seretut" },
          { name: "Kabianga" },
          { name: "Kapsuser" },
          { name: "Waldai" }
        ]
      },
      {
        name: "Bureti",
        wards: [
          { name: "Cheboin" },
          { name: "Chemosot" },
          { name: "Cheplanget" },
          { name: "Kapkatet" },
          { name: "Kisiara" },
          { name: "Litein" },
          { name: "Tebesonik" }
        ]
      },
      {
        name: "Kipkelion East",
        wards: [
          { name: "Chepseon" },
          { name: "Kedowa/Kimugul" },
          { name: "Londiani" },
          { name: "Tendeno/Sorget" }
        ]
      },
      {
        name: "Kipkelion West",
        wards: [
          { name: "Chilchila" },
          { name: "Kamasian" },
          { name: "Kipkelion" },
          { name: "Kunyak" }
        ]
      },
      {
        name: "Sigowet/Soin",
        wards: [
          { name: "Kaplelartet" },
          { name: "Sigowet" },
          { name: "Soin" },
          { name: "Soliat" }
        ]
      }
    ]
  },
  {
    name: "Kiambu County",
    constituencies: [
      {
        name: "Gatundu North",
        wards: [
          { name: "Chania" },
          { name: "Githobokoni" },
          { name: "Gituamba" },
          { name: "Mang'u" }
        ]
      },
      {
        name: "Gatundu South",
        wards: [
          { name: "Kiamwangi" },
          { name: "Kiganjo" },
          { name: "Ndarugu" },
          { name: "Ngenda" }
        ]
      },
      {
        name: "Githunguri",
        wards: [
          { name: "Githiga" },
          { name: "Githunguri" },
          { name: "Ikinu" },
          { name: "Komothai" },
          { name: "Ngewa" }
        ]
      },
      {
        name: "Juja",
        wards: [
          { name: "Juja" },
          { name: "Kalimoni" },
          { name: "Murera" },
          { name: "Theta" },
          { name: "Witeithie" }
        ]
      },
      {
        name: "Kabete",
        wards: [
          { name: "Gitaru" },
          { name: "Kabete" },
          { name: "Muguga" },
          { name: "Nyadhuna" },
          { name: "Uthiru" }
        ]
      },
      {
        name: "Kiambaa",
        wards: [
          { name: "Cianda" },
          { name: "Karuri" },
          { name: "Kihara" },
          { name: "Muchatha" },
          { name: "Ndenderu" }
        ]
      },
      {
        name: "Kiambu",
        wards: [
          { name: "Ndumberi" },
          { name: "Riabai" },
          { name: "Ting'ang'a" },
          { name: "Township" }
        ]
      },
      {
        name: "Kikuyu",
        wards: [
          { name: "Karai" },
          { name: "Kikuyu" },
          { name: "Kinoo" },
          { name: "Nachu" },
          { name: "Sigona" }
        ]
      },
      {
        name: "Lari",
        wards: [
          { name: "Kamburu" },
          { name: "Kijabe" },
          { name: "Kinale" },
          { name: "Lari/Kirenga" },
          { name: "Nyanduma" }
        ]
      },
      {
        name: "Limuru",
        wards: [
          { name: "Bibirioni" },
          { name: "Limuru Central" },
          { name: "Limuru East" },
          { name: "Ndeiya" },
          { name: "Ngecha Tigoni" }
        ]
      },
      {
        name: "Ruiru",
        wards: [
          { name: "Biashara" },
          { name: "Gatongora" },
          { name: "Gitothua" },
          { name: "Kahawa Sukari" },
          { name: "Kahawa Wendani" },
          { name: "Kiuu" },
          { name: "Mwihoko" },
          { name: "Mwiki" }
        ]
      },
      {
        name: "Thika Town",
        wards: [
          { name: "Gatuanyaga" },
          { name: "Hospital" },
          { name: "Kamenu" },
          { name: "Ngoliba" },
          { name: "Township" }
        ]
      }  
    ]
  },
  {
    name: "Kilifi County",
    constituencies: [
      {
        name: "Ganze",
        wards: [
          { name: "Bamba" },
          { name: "Ganze" },
          { name: "Jaribuni" },
          { name: "Sokoke" }
        ]
      },
      {
        name: "Kaloleni",
        wards: [
          { name: "Kaloleni" },
          { name: "Kayafungo" },
          { name: "Mariakani" },
          { name: "Mwanamwinga" }
        ]
      },
      {
        name: "Kilifi North",
        wards: [
          { name: "Dabaso" },
          { name: "Kibarani" },
          { name: "Matsangoni" },
          { name: "Mnarani" },
          { name: "Sokoni" },
          { name: "Tezo" },
          { name: "Watamu" }
        ]
      },
      {
        name: "Kilifi South",
        wards: [
          { name: "Chasimba" },
          { name: "Junju" },
          { name: "Mtepeni" },
          { name: "Mwarakaya" },
          { name: "Shimo La Tewa" }
        ]
      },
      {
        name: "Magarini",
        wards: [
          { name: "Adu" },
          { name: "Garashi" },
          { name: "Gongoni" },
          { name: "Magarini" },
          { name: "Marafa" },
          { name: "Sabaki" }
        ]
      },
      {
        name: "Malindi",
        wards: [
          { name: "Ganda" },
          { name: "Jilore" },
          { name: "Kakuyuni" },
          { name: "Malindi Town" },
          { name: "Shella" } 
        ]
      },
      {
        name: "Rabai",
        wards: [
          { name: "Kambe/Ribe" },
          { name: "Mwawesa" },
          { name: "Rabai/Kisurutini" },
          { name: "Ruruma" }
        ]
      }
    ]
  },
  {
    name: "Kirinyaga County",
    constituencies: [
      {
        name: "Gichugu",
        wards: [
          { name: "Baragwi" },
          { name: "Kabare" },
          { name: "Karumandi" },
          { name: "Ngariama" },
          { name: "Njukiini" }
        ]
      },
      {
        name: "Kirinyaga Central",
        wards: [
          { name: "Inoi" },
          { name: "Kanyekini" },
          { name: "Kerugoya" },
          { name: "Mutira" }
        ]
      },
      {
        name: "Mwea",
        wards: [
          { name: "Gathigiriri" },
          { name: "Kangai" },
          { name: "Murinduko" },
          { name: "Mutithi" },
          { name: "Nyangati" },
          { name: "Tebere" },
          { name: "Thiba" },
          { name: "Wamumu" }
        ]
      },
      {
        name: "Ndia",
        wards: [
          { name: "Kariti" },
          { name: "Kiine" },
          { name: "Mukure" }
        ]
      }
    ]
  },
  {
    name: "Kisii County",
    constituencies: [
      {
        name: "Bobasi",
        wards: [
          { name: "Basi Bogetaorio" },
          { name: "Basi Central" },
          { name: "Bobasi Boitangare" },
          { name: "Bobasi Chache" },
          { name: "Masige East" },
          { name: "Masige West" },
          { name: "Nyacheki" },
          { name: "Sameta/Mokwerero" }
        ]
      },
      {
        name: "Bomachoge Borabu",
        wards: [
          { name: "Bokimonge" },
          { name: "Bombaba Borabu" },
          { name: "Boochi Borabu" },
          { name: "Magenche" }
        ]
      },
      {
        name: "Bomachoge Chache",
        wards: [
          { name: "Boochi/Tendere" },
          { name: "Bosoti/Sengera" },
          { name: "Majoge Basi" }
        ]
      },
      {
        name: "Bonchari",
        wards: [
          { name: "Bogiakumu" },
          { name: "Bomariba" },
          { name: "Bomorenda" },
          { name: "Riana" }
        ]
      },
      {
        name: "Kitutu Chache North",
        wards: [
          { name: "Kegogi" },
          { name: "Marani" },
          { name: "Monyerero" },
          { name: "Sensi" }
        ]
      },
      {
        name: "Kitutu Chache South",
        wards: [
          { name: "Bogeka" },
          { name: "Bogusero" },
          { name: "Kitutu Central" },
          { name: "Nyakoe" },
          { name: "Nyatieko" }
        ]
      },
      {
        name: "Nyaribari Chache",
        wards: [
          { name: "Birongo" },
          { name: "Bobaracho" },
          { name: "Ibeno" },
          { name: "Keumbu" },
          { name: "Kiogoro" },
          { name: "Kisii Central" }
        ]
      },
      {
        name: "Nyaribari Masaba",
        wards: [
          { name: "Gesusu" },
          { name: "Ichuni" },
          { name: "Kiamokama" },
          { name: "Masimba" },
          { name: "Nyamasibi" }
        ]
      },
      {
        name: "South Mugirango",
        wards: [
          { name: "Bogetenga" },
          { name: "Boikang'a" },
          { name: "Borabu/Chitago" },
          { name: "Getenga" },
          { name: "Moticho" },
          { name: "Tabaka" }
        ]
      }
    ]
  },
  {
    name: "Kisumu County",
    constituencies: [
      {
        name: "Kisumu Central",
        wards: [
          { name: "Kondele" },
          { name: "Market Milimani" },
          { name: "Migosi" },
          { name: "Nyalenda B" },
          { name: "Railways" },
          { name: "Shaurimoyo Kaloleni" }
        ]
      },
      {
        name: "Kisumu East",
        wards: [
          { name: "Kajulu" },
          { name: "Kolwa Central" },
          { name: "Kolwa East" },
          { name: "Manyatta 'B'" },
          { name: "Nyalenda 'A'" }
        ]
      },
      {
        name: "Kisumu West",
        wards: [
          { name: "Central Kisumu" },
          { name: "Kisumu North" },
          { name: "North West Kisumu" },
          { name: "South West Kisumu" },
          { name: "West Kisumu" }
        ]
      },
      {
        name: "Muhoroni",
        wards: [
          { name: "Chemelil"},
          { name: "Masogo/Nyang'oma" },
          { name: "Miwani" },
          { name: "Muhoroni/Koru" },
          { name: "Ombeyi" }
        ]
      },
      {
        name: "Nyakach",
        wards: [
          { name: "Central Nyakach" },
          { name: "North Nyakach" },
          { name: "South East Nyakach" },
          { name: "South West Nyakach" },
          { name: "West Nyakach" }
        ]
      },
      {
        name: "Nyando",
        wards: [
          { name: "Ahero" },
          { name: "Awasi/Onjiko" },
          { name: "East Kano/Wawidhi" },
          { name: "Kabonyo/Kanyagwal" },
          { name: "Kobura" }
        ]
      },
      {
        name: "Seme",
        wards: [
          { name: "Central Seme" },
          { name: "East Seme" },
          { name: "North Seme" },
          { name: "West Seme" }
        ]
      }
    ]
  },
  {
    name: "Kitui County",
    constituencies: [
      {
        name: "Kitui Central",
        wards: [
          { name: "Kyangwithya East" },
          { name: "Kyangwithya West" },
          { name: "Miambani" },
          { name: "Mulango" },
          { name: "Township" }
        ]
      },
      {
        name: "Kitui East",
        wards: [
          { name: "Chuluni" },
          { name: "Endau/Malalani" },
          { name: "Mutito/Kaliku" },
          { name: "Nzambani" },
          { name: "Voo/Kyamatu" },
          { name: "Zombe/Mwitika" }
        ]
      },
      {
        name: "Kitui Rural",
        wards: [
          { name: "Kanyangi" },
          { name: "Kisasi" },
          { name: "Kwavonza/Yatta" },
          { name: "Mbitini" }
        ]
      },
      {
        name: "Kitui South",
        wards: [
          { name: "Athi" },
          { name: "Ikanga/Kyatune" },
          { name: "Ikutha" },
          { name: "Kanziko" },
          { name: "Mutha" },
          { name: "Mutomo" }
        ]   
      },
      {
        name: "Kitui West",
        wards: [
          { name: "Kauwi" },
          { name: "Kwa Mutonga/Kithumula" },
          { name: "Matinyani" },
          { name: "Mutonguini" }
        ]
      },
      {
        name: "Mwingi Central",
        wards: [
          { name: "Central" },
          { name: "Kivou" },
          { name: "Mui" },
          { name: "Nguni" },
          { name: "Nuu" },
          { name: "Waita" }
        ]
      },
      {
        name: "Mwingi North",
        wards: [
          { name: "Kyuso" },
          { name: "Mumoni" },
          { name: "Ngomeni" },
          { name: "Tharaka" },
          { name: "Tseikuru" }
        ]
      },
      {
        name: "Mwingi West",
        wards: [
          { name: "Kiomo/Kyethani" },
          { name: "Kyome/Thaana" },
          { name: "Migwani" },
          { name: "Nguutani" }
        ]
      }
    ]
  },
  {
    name: "Kwale County",
    constituencies: [
      {
        name: "Kinango",
        wards: [
          { name: "Chengoni/Samburu" },
          { name: "Kasemeni" },
          { name: "Kinango" },
          { name: "Mackinnon Road" },
          { name: "Mwavumbo" },
          { name: "Ndavaya" },
          { name: "Puma" }
        ]
      },
      {
        name: "Lungalunga",
        wards: [
          { name: "Dzombo" },
          { name: "Mwereni" },
          { name: "Pongwe/Kikoneni" },
          { name: "Vanga" }
        ]
      },
      {
        name: "Matuga",
        wards: [
          { name: "Kubo South" },
          { name: "Mkongani" },
          { name: "Tiwi" },
          { name: "Tsimba Golini" },
          { name: "Waa" }
        ]
      },
      {
        name: "Msambweni",
        wards: [
          { name: "Gombato Bongwe" },
          { name: "Kinondo" },
          { name: "Ramisi" },
          { name: "Ukunda" }
        ]
      }
    ]
  },
  {
    name: "Laikipia County",
    constituencies: [
      {
        name: "Laikipia East",
        wards: [
          { name: "Nanyuki" },
          { name: "Ngobit" },
          { name: "Thingithu" },
          { name: "Tigithi" },
          { name: "Umande" }
        ]
      },
      {
        name: "Laikipia North",
        wards: [
          { name: "Mugogodo East" },
          { name: "Mugogodo West" },
          { name: "Segera" },
          { name: "Sosian" }
        ]
      },
      {
        name: "Laikipia West",
        wards: [
          { name: "Githiga" },
          { name: "Igwamiti" },
          { name: "Marmanet" },
          { name: "Ol-Moran" },
          { name: "Rumuruti Township" },
          { name: "Salama" }
        ]
      }
    ]
  },
  {
    name: "Lamu County",
    constituencies: [
      {
        name: "Lamu East",
        wards: [
          { name: "Basuba" },
          { name: "Faza" },
          { name: "Kiunga" }
          
        ]
      },
      {
        name: "Lamu West",
        wards: [
          { name: "Bahari" },
          { name: "Hindi" },
          { name: "Hongwe" },
          { name: "Mkomani" },
          { name: "Mkunumbi" },
          { name: "Shella" },
          { name: "Witu" } 
        ]
      }
    ]
  },
  {
    name: "Machakos County",
    constituencies: [
      {
        name: "Kangundo",
        wards: [
          { name: "Kangundo Central" },
          { name: "Kangundo East" },
          { name: "Kangundo North" },
          { name: "Kangundo West" }
        ]
      },
      {
        name: "Kathiani",
        wards: [
          { name: "Kathiani Central" },
          { name: "Lower Kaewa/Kaani" },
          { name: "Mitaboni" },
          { name: "Upper Kaewa/Iveti" }
        ]
      },
      {
        name: "Machakos Town",
        wards: [
          { name: "Kalama" },
          { name: "Kola" },
          { name: "Machakos Central" },
          { name: "Mua" },
          { name: "Mumbuni North" },
          { name: "Mutituni" },
          { name: "Muvuti/Kiima-Kimwe" }
        ]
      },
      {
        name: "Masinga",
        wards: [
          { name: "Ekalakala" },
          { name: "Kivaa" },
          { name: "Masinga Central" },
          { name: "Muthesya" },
          { name: "Ndithini" }
        ]
      },
      {
        name: "Matungulu",
        wards: [
          { name: "Kyeleni" },
          { name: "Matungulu East" },
          { name: "Matungulu North" },
          { name: "Matungulu West" },
          { name: "Tala" }
        ]
      },
      {
        name: "Mavoko",
        wards: [
          { name: "Athi River" },
          { name: "Kinanie" },
          { name: "Muthwani" },
          { name: "Syokimau/Mulolongo" }
        ]
      },
      {
        name: "Mwala",
        wards: [
          { name: "Kibauni" },
          { name: "Makutano/Mwala" },
          { name: "Masii" },
          { name: "Mbiuni" },
          { name: "Muthetheni" },
          { name: "Wamunyu" }
        ]
      },
      {
        name: "Yatta",
        wards: [
          { name: "Ikombe" },
          { name: "Katangi" },
          { name: "Kithimani" },
          { name: "Matuu" },
          { name: "Ndalani" }
        ]
      }

    ]
  },
  {
    name: "Makueni County",
    constituencies: [
      {
        name: "Kaiti",
        wards: [
          { name: "Ilima" },
          { name: "Kee" },
          { name: "Kilungu" },
          { name: "Ukia" }
        ]
      },
      {
        name: "Kibwezi East",
        wards: [
          { name: "Ivingoni/Nzambani" },
          { name: "Masongaleni" },
          { name: "Mtito Andei" },
          { name: "Thange" }
        ]
      },
      {
        name: "Kibwezi West",
        wards: [
          { name: "Emali/Mulala" },
          { name: "Kikumbulyu North" },
          { name: "Kikumbulyu South" },
          { name: "Makindu" },
          { name: "Nguu/Masumba" },
          { name: "Nguumo" }
        ]
      },
      {
        name: "Kilome",
        wards: [
          { name: "Kasikeu" },
          { name: "Kiima Kiu/Kalanzoni" },
          { name: "Mukaa" }
        ]
      },
      {
        name: "Makueni",
        wards: [
          { name: "Kathonzweni" },
          { name: "Kitise/Kithuki" },
          { name: "Mavindini" },
          { name: "Mbitini" },
          { name: "Muvau/Kikuumini" },
          { name: "Nzaui/Kilili/Kalamba" },
          { name: "Wote" }
        ]
      },
      {
        name: "Mbooni",
        wards: [
          { name: "Kalawa" },
          { name: "Kisau/Kiteta" },
          { name: "Kithungo/Kitundu" },
          { name: "Mbooni" },
          { name: "Tulimani" },
          { name: "Waia-Kako" }  
        ]
      }
    ]
  },
  {
    name: "Mandera County",
    constituencies: [
      {
        name: "Banissa",
        wards: [
          { name: "Banissa" },
          { name: "Derkhale" },
          { name: "Guba" },
          { name: "Kiliwehiri" },
          { name: "Malkamari" }
        ]
      },
      {
        name: "Lafey",
        wards: [
          { name: "Alango Gof" },
          { name: "Fino" },
          { name: "Lafey" },
          { name: "Libehia" },
          { name: "Waranqara" }  
        ]
      },
      {
        name: "Mandera East",
        wards: [
          { name: "Arabia" },
          { name: "Bulla Mpya" },
          { name: "Khalalio" },
          { name: "Neboi" },
          { name: "Township" }
        ]
      },
      {
        name: "Mandera North",
        wards: [
          { name: "Ashabito" },
          { name: "Guticha" },
          { name: "Morothile" },
          { name: "Rhamu" },
          { name: "Rhamu-Dimtu" }
        ]
      },
      {
        name: "Mandera South",
        wards: [
          { name: "Elwak North" },
          { name: "Elwak South" },
          { name: "Kutulo" },
          { name: "Shimbir Fatuma" },
          { name: "Wargadud" } 
        ]
      },
      {
        name: "Mandera West",
        wards: [
          { name: "Dandu" },
          { name: "Gither" },
          { name: "Lagsure" },
          { name: "Takaba" },
          { name: "Takaba South" }  
        ]
      }
    ]
  },
  {
    name: "Marsabit County",
    constituencies: [
      {
        name: "Laisamis",
        wards: [
          { name: "Kargi/South Horr" },
          { name: "Korr/Ngurunit" },
          { name: "Laisamis" },
          { name: "Logo Logo" },
          { name: "Loiyangalani" }  
        ]
      },
      {
        name: "Moyale",
        wards: [
          { name: "Butiye" },
          { name: "Golbo" },
          { name: "Heillu/Manyatta" },
          { name: "Moyale Township" },
          { name: "Obbu" },
          { name: "Sololo" },
          { name: "Uran" }
        ]
      },
      {
        name: "North Horr",
        wards: [
          { name: "Dukana" },
          { name: "Illeret" },
          { name: "Maikona" },
          { name: "North Horr" },
          { name: "Turbi" }
        ]
      },
      {
        name: "Saku",
        wards: [
          { name: "Karare" },
          { name: "Marsabit Central" },
          { name: "Sagante/Jaldesa" }
        ]
      }
    ]
  },
  {
    name: "Meru County",
    constituencies: [
      {
        name: "Buuri",
        wards: [
          { name: "Kibirichia" },
          { name: "Kiirua/Naari" },
          { name: "Kisima" },
          { name: "Ruiri/Rwarera" },
          { name: "Timau" }
        ]
      },
      {
        name: "Central Imenti",
        wards: [
          { name: "Abothuguchi Central" },
          { name: "Abothuguchi West" },
          { name: "Kiagu" },
          { name: "Mwanganthia" }
        ]
      },
      {
        name: "Igembe Central",
        wards: [
          { name: "Akirang'ondu" },
          { name: "Athiru Ruujine" },
          { name: "Igembe East" },
          { name: "Kangeta" },
          { name: "Njia" }
        ]
      },
      {
        name: "Igembe North",
        wards: [
          { name: "Amwathi" },
          { name: "Antuambui" },
          { name: "Antubetwe Kiongo" },
          { name: "Naathu" },
          { name: "Ntunene" }
        ]
      },
      {
        name: "Igembe South",
        wards: [
          { name: "Akachiu" },
          { name: "Athiru Gaiti" },
          { name: "Kanuni" },
          { name: "Kiegoi/Antubochiu" },
          { name: "Maua" }
        ]
      },
      {
        name: "North Imenti",
        wards: [
          { name: "Municipality" },
          { name: "Ntima East" },
          { name: "Ntima West" },
          { name: "Nyaki East" },
          { name: "Nyaki West" }
        ]
      },
      {
        name: "South Imenti",
        wards: [
          { name: "Abogeta East" },
          { name: "Abogeta West" },
          { name: "Igoji East" },
          { name: "Igoji West" },
          { name: "Mitunguu" },
          { name: "Nkuene"}
        ]
      },
      {
        name: "Tigania East",
        wards: [
          { name: "Karama" },
          { name: "Kiguchwa" },
          { name: "Mikinduri" },
          { name: "Muthara" },
          { name: "Thangatha" }
        ]
      },
      {
        name: "Tigania West",
        wards: [
          { name: "Akithii" },
          { name: "Athwana" },
          { name: "Kianjai" },
          { name: "Mbeu" },
          { name: "Nkomo" }
        ]
      }
    ]
  },
  {
    name: "Migori County",
    constituencies: [
      {
        name: "Awendo",
        wards: [
          { name: "Central Sakwa" },
          { name: "North Sakwa" },
          { name: "South Sakwa" },
          { name: "West Sakwa" }
        ]
      },
      {
        name: "Kuria East",
        wards: [
          { name: "Gokeharaka/Getambwega" },
          { name: "Ntimaru East" },
          { name: "Ntimaru West" },
          { name: "Nyabasi East" },
          { name: "Nyabasi West" }
        ]
      },
      {
        name: "Kuria West",
        wards: [
          { name: "Bukira Central/Ikerege" },
          { name: "Bukira East" },
          { name: "Isibania" },
          { name: "Makerero" },
          { name: "Masaba" },
          { name: "Nyamosense/Komosoko" },
          { name: "Tagare" }
        ]
      },
      {
        name: "Nyatike",
        wards: [
          { name: "Got Kachola" },
          { name: "Kachien'g" },
          { name: "Kaler" },
          { name: "Kanyasa" },
          { name: "Macalder/Kanyarwanda" },
          { name: "Muhuru" },
          { name: "North Kadem" }
        ]
      },
      {
        name: "Rongo",
        wards: [
          { name: "Central Kamagambo" },
          { name: "East Kamagambo" },
          { name: "North Kamagambo" },
          { name: "South Kamagambo" }
        ]
      },
      {
        name: "Suna East",
        wards: [
          { name: "God Jope" },
          { name: "Kakrao" },
          { name: "Kwa" },
          { name: "Suna Central" }  
        ]
      },
      {
        name: "Suna West",
        wards: [
          { name: "Ragana-Oruba" },
          { name: "Wasimbete" },
          { name: "Wasweta II" },
          { name: "Wiga" }
        ]
      },
      {
        name: "Uriri",
        wards: [
          { name: "Central Kanyamkago" },
          { name: "East Kanyamkago" },
          { name: "North Kanyamkago" },
          { name: "South Kanyamkago" },
          { name: "West Kanyamkago" }
        ]
      }
    ]
  },
  {
    name: "Mombasa County",
    constituencies: [
      {
        name: "Changamwe",
        wards: [
          { name: "Airport" },
          { name: "Chaani" },
          { name: "Changamwe" },
          { name: "Kipevu" },
          { name: "Port Reitz" } 
        ]
      },
      {
        name: "Jomvu",
        wards: [
          { name: "Jomvu Kuu" },
          { name: "Mikindani" },
          { name: "Miritini" }
        ]
      },
      {
        name: "Kisauni",
        wards: [
          { name: "Bamburi" },
          { name: "Junda" },
          { name: "Magogoni" },
          { name: "Mjambere" },
          { name: "Mtopanga" },
          { name: "Mwakirunge" },
          { name: "Shanzu" }
        ]
      },
      {
        name: "Likoni",
        wards: [
          { name: "Bofu" },
          { name: "Likoni" },
          { name: "Mtongwe" },
          { name: "Shika Adabu" },
          { name: "Timbwani" }
        ]
      },
      {
        name: "Mvita",
        wards: [
          { name: "Majengo" },
          { name: "Mji Wa Kale/Makadara" },
          { name: "Shimanzi/Ganjoni" },
          { name: "Tononoka" },
          { name: "Tudor" }
        ]
      },
      {
        name: "Nyali",
        wards: [
          { name: "Frere Town" },
          { name: "Kadzandani" },
          { name: "Kongowea" },
          { name: "Mkomani" },
          { name: "Ziwa La Ng'ombe" }
        ]
      }
    ]
  },
  {
    name: "Murang'a County",
    constituencies: [
      {
        name: "Gatanga",
        wards: [
          { name: "Gatanga" },
          { name: "Ithanga" },
          { name: "Kakuzi/Mitubiri" },
          { name: "Kariara" },
          { name: "Kihumbu-ini" },
          { name: "Mugumo-ini" }
        ]
      },
      {
        name: "Kandara",
        wards: [
          { name: "Gaichanjiru" },
          { name: "Ithiru" },
          { name: "Kagundu-ini" },
          { name: "Muruka" },
          { name: "Ng'araria" },
          { name: "Ruchu" }
        ]
      },
      {
        name: "Kangema",
        wards: [
          { name: "Kanyenya-ini" },
          { name: "Muguru" },
          { name: "Rwathia" }
        ]
      },
      {
        name: "Kigumo",
        wards: [
          { name: "Kahumbu" },
          { name: "Kangari" },
          { name: "Kigumo" },
          { name: "Kinyona" },
          { name: "Muthithi" } 
        ]
      },
      {
        name: "Kiharu",
        wards: [
          { name: "Gaturi" },
          { name: "Mbiri" },
          { name: "Mugoiri" },
          { name: "Murarandia" },
          { name: "Township" },
          { name: "Wangu" }
        ]
      },
            {
        name: "Maragwa",
        wards: [
          { name: "Ichagaki" },
          { name: "Kamahuha" },
          { name: "Kambiti" },
          { name: "Kimorori/Wempa" },
          { name: "Makuyu" },
          { name: "Nginda" }
        ]
      },
      {
        name: "Mathioya",
        wards: [
          { name: "Gitugi" },
          { name: "Kamacharia" },
          { name: "Kiru" }
        ]
      }
    ]
  },
  {
    name: "Nairobi County",
    constituencies: [
      {
        name: "Dagoretti North",
        wards: [
          { name: "Gatina" },
          { name: "Kabiro" },
          { name: "Kawangware" },
          { name: "Kileleshwa" },
          { name: "Kilimani" }  
        ]
      },
      {
        name: "Dagoretti South",
        wards: [
          { name: "Mutu-ini" },
          { name: "Ngando" },
          { name: "Riruta" },
          { name: "Uthiru/Ruthimitu" },
          { name: "Waithaka" }
        ]
      },
      {
        name: "Embakasi Central",
        wards: [
          { name: "Kayole Central" },
          { name: "Kayole North" },
          { name: "Kayole South" },
          { name: "Komarock" },
          { name: "Matopeni/Spring Valley" }
        ]
      },
      {
        name: "Embakasi East",
        wards: [
          { name: "Embakasi" },
          { name: "Lower Savannah" },
          { name: "Mihango" },
          { name: "Upper Savannah" },  
          { name: "Utawala" }
        ]
      },
      {
        name: "Embakasi North",
        wards: [
          { name: "Dandora Area I" },
          { name: "Dandora Area II" },
          { name: "Dandora Area III" },
          { name: "Dandora Area IV" },
          { name: "Kariobangi North" }
        ]
      },
      {
        name: "Embakasi South",
        wards: [
          { name: "Imara Daima" },
          { name: "Kwa Njenga" },
          { name: "Kwa Reuben" },
          { name: "Kware" },
          { name: "Pipeline" }
        ]
      },
      {
        name: "Embakasi West",
        wards: [
          { name: "Kariobangi South" },
          { name: "Mowlem" },
          { name: "Umoja I" },
          { name: "Umoja II" } 
        ]
      },
      {
        name: "Kamukunji",
        wards: [
          { name: "Airbase" },
          { name: "California" },
          { name: "Eastleigh North" },
          { name: "Eastleigh South" },
          { name: "Pumwani" } 
        ]
      },
      {
        name: "Kasarani",
        wards: [
          { name: "Clay City" },
          { name: "Kasarani" },
          { name: "Mwiki" },  
          { name: "Njiru" },
          { name: "Ruai" }
        ]
      },
      {
        name: "Kibra",
        wards: [
          { name: "Laini Saba" },
          { name: "Lindi" },
          { name: "Makina" },
          { name: "Sarangombe" },
          { name: "Woodley/Kenyatta Golf Course" }
        ]
      },
      {
        name: "Lang'ata",
        wards: [
          { name: "Karen" },
          { name: "Mugumu-ini" },
          { name: "Nairobi West" },
          { name: "Nyayo Highrise" },
          { name: "South C" }
        ]
      },
      {
        name: "Makadara",
        wards: [
          { name: "Harambee" },
          { name: "Makongeni" },
          { name: "Maringo/Hamza" },
          { name: "Viwandani" }
        ]
      },
      {
        name: "Mathare",
        wards: [
          { name: "Hospital" },
          { name: "Huruma" },
          { name: "Kiamaiko" },
          { name: "Mabatini" },
          { name: "Mlango Kubwa" },
          { name: "Ngei" }
        ]
      },
      {
        name: "Roysambu",
        wards: [
          { name: "Githurai" },
          { name: "Kahawa" },
          { name: "Kahawa West" },
          { name: "Roysambu" },
          { name: "Zimmerman" } 
        ]
      },
      {
        name: "Ruaraka",
        wards: [
          { name: "Baba Dogo" },
          { name: "Korogocho" },
          { name: "Lucky Summer" },
          { name: "Mathare North" },
          { name: "Utalii" } 
        ]
      },
      {
        name: "Starehe",
        wards: [
          { name: "Landimawe" },
          { name: "Nairobi Central" },
          { name: "Nairobi South" },
          { name: "Ngara" },
          { name: "Pangani" },
          { name: "Ziwani/Kariokor" }  
        ]
      },
      {
        name: "Westlands",
        wards: [
          { name: "Kangemi" },
          { name: "Karura" },
          { name: "Kitisuru" },
          { name: "Mountain View" },
          { name: "Parklands/Highridge" } 
        ]
      }
    ]
  },
  {
    name: "Nakuru County",
    constituencies: [
      {
        name: "Bahati",
        wards: [
          { name: "Bahati" },
          { name: "Dundori" },
          { name: "Kabatini" },
          { name: "Kiamaina" },
          { name: "Lanet/Umoja" }
        ]
      },
      {
        name: "Gilgil",
        wards: [
          { name: "Elementaita" },
          { name: "Gilgil" },
          { name: "Malewa West" },
          { name: "Mbaruk/Eburu" },
          { name: "Murindati" }
        ]
      },
      {
        name: "Kuresoi North",
        wards: [
          { name: "Kamara" },
          { name: "Kiptororo" },
          { name: "Nyota" },
          { name: "Sirikwa" }  
        ]
      },
      {
        name: "Kuresoi South",
        wards: [
          { name: "Amalo" },
          { name: "Keringet" },
          { name: "Kiptagich" },
          { name: "Tinet" }
        ]
      },
      {
        name: "Molo",
        wards: [
          { name: "Elburgon" },
          { name: "Mariashoni" },
          { name: "Molo" },
          { name: "Turi" }
        ]
      },
      {
        name: "Naivasha",
        wards: [
          { name: "Biashara" },
          { name: "Hells Gate" },
          { name: "Lake View" },
          { name: "Mai Mahiu" },
          { name: "Maiella" },
          { name: "Naivasha East" },
          { name: "Olkaria" },
          { name: "Viwandani" }
        ]
      },
      {
        name: "Nakuru Town East",
        wards: [
          { name: "Biashara" },
          { name: "Flamingo" },
          { name: "Kivumbini" },
          { name: "Menengai" },
          { name: "Nakuru East" }
        ]
      },
      {
        name: "Nakuru Town West",
        wards: [
          { name: "Barut" },
          { name: "Kapkures" },
          { name: "Kaptembwo" },
          { name: "London" },
          { name: "Rhoda" },
          { name: "Shaabab" }
        ]
      },
      {
        name: "Njoro",
        wards: [
          { name: "Kihingo" },
          { name: "Lare" },
          { name: "Mau Narok" },
          { name: "Mauche" },
          { name: "Nessuit" },
          { name: "Njoro" }
        ]
      },
      {
        name: "Rongai",
        wards: [
          { name: "Menengai West" },
          { name: "Mosop" },
          { name: "Soin" },
          { name: "Solai" },
          { name: "Visoi" }
        ]
      },
      {
        name: "Subukia",
        wards: [
          { name: "Kabazi" },
          { name: "Subukia" },
          { name: "Waseges" }
        ]
      }
    ]
  },
  {
    name: "Nandi County",
    constituencies: [
      {
        name: "Aldai",
        wards: [
          { name: "Kabwareng" },
          { name: "Kaptumo-Kaboi" },
          { name: "Kemeloi-Maraba" },
          { name: "Kobujoi" },
          { name: "Koyo-Ndurio" },
          { name: "Terik" }  
        ]
      },
      {
        name: "Chesumei",
        wards: [
          { name: "Chemundu/Kapng'etuny" },
          { name: "Kaptel/Kamoiywo" },
          { name: "Kiptuya" },
          { name: "Kosirai" },
          { name: "Lelmokwo/Ngechek" }
        ]
      },
      {
        name: "Emgwen",
        wards: [
          { name: "Chepkumia" },
          { name: "Kapkangani" },
          { name: "Kapsabet" },
          { name: "Kilibwoni" }
        ]
      },
      {
        name: "Mosop",
        wards: [
          { name: "Chepterwai" },
          { name: "Kabisaga" },
          { name: "Kabiyet" },
          { name: "Kipkaren" },
          { name: "Kurgung/Surungai" },
          { name: "Ndalat" },
          { name: "Sangalo/Kebulonik" }
        ]
      },
      {
        name: "Nandi Hills",
        wards: [
          { name: "Chepkunyuk" },
          { name: "Kapchorua" },
          { name: "Nandi Hills" },
          { name: "Ol'lessos" }  
        ]
      },
      {
        name: "Tinderet",
        wards: [
          { name: "Chemelil/Chemase" },
          { name: "Kapsimotwo" },
          { name: "Songhor/Soba" },
          { name: "Tindiret" }
        ]
      }
    ]
  },
  {
    name: "Narok County",
    constituencies: [
      {
        name: "Emurua Dikirr",
        wards: [
          { name: "Ilkerin" },
          { name: "Kapsasian" },
          { name: "Mogondo" },
          { name: "Oloimasani" }
          
        ]
      },
      {
        name: "Kilgoris",
        wards: [
          { name: "Angata Barikoi" },
          { name: "Keyian" },
          { name: "Kilgoris Central" },
          { name: "Kimintet" },
          { name: "Lolgorian" },
          { name: "Shankoe" } 
        ]
      },
      {
        name: "Narok East",
        wards: [
          { name: "Ildamat" },
          { name: "Keekonyokie" },
          { name: "Mosiro" },
          { name: "Suswa" }
        ]
      },
      {
        name: "Narok North",
        wards: [
          { name: "Melili" },
          { name: "Narok Town" },
          { name: "Nkareta" },
          { name: "Olokurto" },
          { name: "Olorropil" },
          { name: "Olpusimoru" }
        ]
      },
      {
        name: "Narok South",
        wards: [
          { name: "Loita" },
          { name: "Majimoto/Naroosura" },
          { name: "Malelo" },
          { name: "Ololulung'a" },
          { name: "Sagamian" },
          { name: "Sogoo" }
        ]
      },
      {
        name: "Narok West",
        wards: [
          { name: "Ilmotiok" },
          { name: "Mara" },
          { name: "Naikarra" },
          { name: "Siana" }
        ]
      }
    ]
  },
  {
    name: "Nyamira County",
    constituencies: [
      {
        name: "Borabu",
        wards: [
          { name: "Esise" },
          { name: "Kiabonyoru" },
          { name: "Mekenene" },
          { name: "Nyansiongo" }
        ]
      },
      {
        name: "Kitutu Masaba",
        wards: [
          { name: "Gachuba" },
          { name: "Gesima" },
          { name: "Kemera" },
          { name: "Magombo" },
          { name: "Manga" },
          { name: "Rigoma" }  
        ]
      },
      {
        name: "North Mugirango",
        wards: [
          { name: "Bokeira" },
          { name: "Bomwagamo" },
          { name: "Ekerenyo" },
          { name: "Itibo" },
          { name: "Magwagwa" }
        ]
      },
      {
        name: "West Mugirango",
        wards: [
          { name: "Bogichora" },
          { name: "Bonyamatuta" },
          { name: "Bosamaro" },
          { name: "Nyamaiya" },
          { name: "Township" }
        ]
      }
    ]
  },
  {
    name: "Nyandarua County",
    constituencies: [
      {
        name: "Kinangop",
        wards: [
          { name: "Engineer" },
          { name: "Gathara" },
          { name: "Githabai" },
          { name: "Magumu" },
          { name: "Murungaru" },
          { name: "Njabini/Kiburu" },
          { name: "North Kinangop" },
          { name: "Nyakio" }
        ]
      },
      
      {
        name: "Kipipiri",
        wards: [
          { name: "Geta" },
          { name: "Githioro" },
          { name: "Kipipiri" },
          { name: "Wanjohi" }
        ]
      },
      {
        name: "Ndaragwa",
        wards: [
          { name: "Central" },
          { name: "Kiriita" },
          { name: "Leshau/Pondo" },
          { name: "Shamata" }
        ]
      },
            {
        name: "Ol Jorok",
        wards: [
          { name: "Charagita" },
          { name: "Gathanji" }, 
          { name: "Gatimu" },
          { name: "Weru" }
        ]
      },
      {
        name: "Ol Kalou",
        wards: [
          { name: "Kaimbaga" },
          { name: "Kanjuiri Range" },
          { name: "Karau" },
          { name: "Mirangine" },
          { name: "Rurii" }
        ]
      }
    ]
  },
  {
    name: "Nyeri County",
    constituencies: [
      {
        name: "Kieni",
        wards: [
          { name: "Gakawa" },
          { name: "Gatarakwa" },
          { name: "Kabaru" },
          { name: "Mugunda" },
          { name: "Mweiga" },
          { name: "Mwiyogo/Endarasha" },
          { name: "Naromoru Kiamathaga" },
          { name: "Thegu River" }
        ]
      },
      {
        name: "Mathira",
        wards: [
          { name: "Iriaini" },
          { name: "Karatina Town" },
          { name: "Kirimukuyu" },
          { name: "Konyu" },
          { name: "Magutu" },
          { name: "Ruguru" }  
        ]
      },
      {
        name: "Mukurweini",
        wards: [
          { name: "Gikondi" },
          { name: "Mukurwe-ini Central" },
          { name: "Mukurwe-ini West" },
          { name: "Rugi" }
        ]
      },
      {
        name: "Nyeri Town",
        wards: [
          { name: "Gatitu/Muruguru" },
          { name: "Kamakwa/Mukaro" },
          { name: "Kiganjo/Mathari" },
          { name: "Ruring'u" },
          { name: "Rware" }
        ]
      },
      {
        name: "Othaya",
        wards: [
          { name: "Chinga" },
          { name: "Iria-ini" },
          { name: "Karima" },
          { name: "Mahiga" }
        ]
      },
      {
        name: "Tetu",
        wards: [
          { name: "Aguthi-Gaaki" },
          { name: "Dedan Kimanthi" },
          { name: "Wamagana" }
        ]
      }
    ]
  },
  {
    name: "Samburu County",
    constituencies: [
      {
        name: "Samburu East",
        wards: [
          { name: "Wamba East" },
          { name: "Wamba North" },
          { name: "Wamba West" },
          { name: "Waso" }
        ]
      },
      {
        name: "Samburu North",
        wards: [
          { name: "Angata Nanyokie" },
          { name: "Baawa" },
          { name: "El-barta" },
          { name: "Nachola" },
          { name: "Ndoto" },
          { name: "Nyiro" }
        ]
      },
      {
        name: "Samburu West",
        wards: [
          { name: "Lodokejek" },
          { name: "Loosuk" },
          { name: "Maralal" },
          { name: "Poro" },
          { name: "Suguta Marmar" }
        ]
      }
    ]
  },
  {
    name: "Siaya County",
    constituencies: [
      {
        name: "Alego Usonga",
        wards: [
          { name: "Central Alego" },
          { name: "North Alego" },
          { name: "Siaya Township" },
          { name: "South East Alego" },
          { name: "Usonga" },
          { name: "West Alego" } 
        ]
      },
      {
        name: "Bondo",
        wards: [
          { name: "Central Sakwa" },
          { name: "North Sakwa" },
          { name: "South Sakwa" },
          { name: "West Sakwa" },
          { name: "West Yimbo" },
          { name: "Yimbo East" }
        ]
      },
      {
        name: "Gem",
        wards: [
          { name: "Central Gem" },
          { name: "East Gem" },
          { name: "North Gem" },
          { name: "South Gem" },
          { name: "West Gem" },
          { name: "Yala Township" }
        ]
      },
      {
        name: "Rarieda",
        wards: [
          { name: "East Asembo" },
          { name: "North Uyoma" },
          { name: "South Uyoma" },
          { name: "West Asembo" },
          { name: "West Uyoma" }
        ]
      },
      {
        name: "Ugenya",
        wards: [
          { name: "East Ugenya" },
          { name: "North Ugenya" },
          { name: "Ukwala" },
          { name: "West Ugenya" }
        ]
      },
      {
        name: "Ugunja",
        wards: [
          { name: "Sidindi" },
          { name: "Sigomere" },
          { name: "Ugunja" }
        ]
      }
    ]
  },
  {
    name: "Taita-Taveta County",
    constituencies: [
      {
        name: "Mwatate",
        wards: [
          { name: "Bura" },
          { name: "Chawia" },
          { name: "Mwatate" },
          { name: "Rong'e" },
          { name: "Wusi/Kishamba" }
        ]
      },
      {
        name: "Taveta",
        wards: [
          { name: "Bomani" },
          { name: "Chala" },
          { name: "Mahoo" },
          { name: "Mata" },
          { name: "Mboghoni" }
        ]
      },
            {
        name: "Voi",
        wards: [
          { name: "Kaloleni" },
          { name: "Kasigau" },
          { name: "Marungu" },
          { name: "Mbololo" },
          { name: "Ngolia" },
          { name: "Sagalla" } 
        ]
      },
      {
        name: "Wundanyi",
        wards: [
          { name: "Mwanda/Mgange" },
          { name: "Werugha" },
          { name: "Wumingu/Kishushe" },
          { name: "Wundanyi/Mbale" }
        ]
      }
    ]
  },
  {
    name: "Tana River County",
    constituencies: [
      {
        name: "Bura",
        wards: [
          { name: "Bangale" },
          { name: "Chewele" },
          { name: "Hirimani" },
          { name: "Madogo" },
          { name: "Sala" }
        ]
      },
      {
        name: "Galole",
        wards: [
          { name: "Chewani" },
          { name: "Kinakomba" },
          { name: "Mikinduni" },
          { name: "Wayu" }
        ]
      },
      {
        name: "Garsen",
        wards: [
          { name: "Garsen Central" },
          { name: "Garsen North" },
          { name: "Garsen South" },
          { name: "Garsen West" },
          { name: "Kipini East" },
          { name: "Kipini West" }
        ]
      }
    ]
  },
  {
    name: "Tharaka-Nithi County",
    constituencies: [
      {
        name: "Chuka/Igambang'ombe",
        wards: [
          { name: "Igambang'ombe" },
          { name: "Karingani" },
          { name: "Magumoni" },
          { name: "Mariani" },
          { name: "Mugwe" }
        ]
      },
      {
        name: "Maara",
        wards: [
          { name: "Chogoria" },
          { name: "Ganga" },
          { name: "Mitheru" },
          { name: "Muthambi" },
          { name: "Mwimbi" }
        ]
      },
      {
        name: "Tharaka",
        wards: [
          { name: "Chiakariga" },
          { name: "Gatunga" },
          { name: "Marimanti" },
          { name: "Muthokima" },
          { name: "Nkondi" }
        ]
      }
    ]
  },
  {
    name: "Trans Nzoia County",
    constituencies: [
      {
        name: "Cherangany",
        wards: [
          { name: "Chepsiro/Kiptoror" },
          { name: "Cherangany/Suwerwa" },
          { name: "Kaplamai" },
          { name: "Makutano" },
          { name: "Motosiet" },
          { name: "Sinyerere" },
          { name: "Sitatunga" }
        ]
      },
      {
        name: "Endebess",
        wards: [
          { name: "Chepchoina" },
          { name: "Endebess" },
          { name: "Matumbei" }
        ]
      },
      {
        name: "kiminini",
        wards: [
          { name: "Hospital" },
          { name: "Kiminini" },
          { name: "Nabiswa" },
          { name: "Sikhendu" },
          { name: "Sirende" },
          { name: "Waitaluk" }
        ]
      },
      {
        name: "Kwanza",
        wards: [
          { name: "Bidii" },
          { name: "Kapomboi" },
          { name: "Keiyo" },
          { name: "Kwanza" }
        ]
      },
      {
        name: "Saboti",
        wards: [
          { name: "Kinyoro" },
          { name: "Machewa" },
          { name: "Matisi" },
          { name: "Saboti" },
          { name: "Tuwani" }
        ]
      }
    ]
  },
  {
    name: "Turkana County",
    constituencies: [
      {
        name: "Loima",
        wards: [
          { name: "Kotaruk/Lobei" },
          { name: "Loima" },
          { name: "Lokiriama/Lorengippi" },
          { name: "Turkwel" }
        ]
      },
      {
        name: "Turkana Central",
        wards: [
          { name: "Kalokol" },
          { name: "Kanamkemer" },
          { name: "Kang'atotha" },
          { name: "Kerio Delta" },
          { name: "Lodwar Township" } 
        ]
      },
      {
        name: "Turkana East",
        wards: [
          { name: "Kapedo/Napeitom" },
          { name: "Katilia" },
          { name: "Lokori/Kochodin" }
        ]
      },
      {
        name: "Turkana North",
        wards: [
          { name: "Kaaleng/Kaikor" },
          { name: "Kaeris" },
          { name: "Kibish" },
          { name: "Lake Zone" },
          { name: "Lapur" },
          { name: "Nakalale" }
        ]
      },
      {
        name: "Turkana South",
        wards: [
          { name: "Kalapata" },
          { name: "Kaputir" },
          { name: "Katilu" },
          { name: "Lobokat" },
          { name: "Lokichar" }
        ]
      },
      {
        name: "Turkana West",
        wards: [
          { name: "Kakuma" },
          { name: "Kalobeyei" },
          { name: "Letea" },
          { name: "Lokichoggio" },
          { name: "Lopur" },
          { name: "Nanaam" },
          { name: "Songot" }
        ]
      }
    ]
  },
  {
    name: "Uasin Gishu County",
    constituencies: [
      {
        name: "Ainabkoi",
        wards: [
          { name: "Ainabkoi/Olare" },
          { name: "Kapsoya" },
          { name: "Kaptagat" }
        ]
      },
      {
        name: "Kapseret",
        wards: [
          { name: "Kipkenyo" },
          { name: "Langas" },
          { name: "Megun" },
          { name: "Ngeria" },
          { name: "Simat/Kapseret" }
        ]
      },
      {
        name: "Kesses",
        wards: [
          { name: "Cheptiret/Kipchamo" },
          { name: "Racecourse" },
          { name: "Tarakwa" },
          { name: "Tulwet/Chuiyat" }
        ]
      },
      {
        name: "Moiben",
        wards: [
          { name: "Karuna/Meibeki" },
          { name: "Kimumu" },
          { name: "Moiben" },
          { name: "Sergoit" },
          { name: "Tembelio" }
        ]
      },
      {
        name: "Soy",
        wards: [
          { name: "Kapkures" },
          { name: "Kipsomba" },
          { name: "Kuinet/Kapsuswa" },
          { name: "Moi's Bridge" },
          { name: "Segero/Barsombe" },
          { name: "Soy" },
          { name: "Ziwa" }
        ]
      },
      {
        name: "Turbo",
        wards: [
          { name: "Huruma" },
          { name: "Kamagut" },
          { name: "Kapsaos" },
          { name: "Kiplombe" },
          { name: "Ngenyilel" },
          { name: "Tapsagoi" }
        ]
      }
    ]
  },
  {
    name: "Vihiga County",
    constituencies: [
      {
        name: "Emuhaya",
        wards: [
          { name: "Central Bunyore" },
          { name: "North East Bunyore" },
          { name: "West Bunyore" }
        ]
      },
      {
        name: "Hamisi",
        wards: [
          { name: "Banja" },
          { name: "Gisambai" },
          { name: "Jepkoyai" },
          { name: "Muhudu" },
          { name: "Shamakhokho" },
          { name: "Shiru" },
          { name: "Tambua" } 
        ]
      },
      {
        name: "Luanda",
        wards: [
          { name: "Emabungo" },
          { name: "Luanda South" },
          { name: "Luanda Township" },
          { name: "Mwibona" },
          { name: "Wemilabi" }
        ]
      },
      {
        name: "Sabatia",
        wards: [
          { name: "Busali" },
          { name: "Chavakali" },
          { name: "Lyaduywa/Izava" },
          { name: "North Maragoli" },
          { name: "West Sabatia" },
          { name: "Wodanga" }
        ]
      },
      {
        name: "Vihiga",
        wards: [
          { name: "Central Maragoli" },
          { name: "Lugaga-Wamuluma" },
          { name: "Mungoma" },
          { name: "South Maragoli" } 
        ]
      }
    ]
  },
  {
    name: "Wajir County",
    constituencies: [
      {
        name: "Eldas",
        wards: [
          { name: "Della" },
          { name: "Eldas" },
          { name: "Elnur/Tula Tula" },
          { name: "Lakoley South/Basir" }
        ]
      },
      {
        name: "Tarbaj",
        wards: [
          { name: "Elben" },
          { name: "Sarman" },
          { name: "Tarbaj" },
          { name: "Wargadud" }
        ]
      },
      {
        name: "Wajir East",
        wards: [
          { name: "Barwago" },
          { name: "Khorof/Harar" },
          { name: "Township" },
          { name: "Wagberi" }
        ]
      },
      {
        name: "Wajir North",
        wards: [
          { name: "Batalu" },
          { name: "Bute" },
          { name: "Danaba" },
          { name: "Godoma" },
          { name: "Gurar" },
          { name: "Korondile" },
          { name: "Malkagufu" }
        ]
      },
      {
        name: "Wajir South",
        wards: [
          { name: "Benane" },
          { name: "Burder" },  
          { name: "Dadaja Bulla" },
          { name: "Diif" },
          { name: "Habasswein" },
          { name: "Ibrahim Ure" },
          { name: "Lagboghol South" }
        ]
      },
      {
        name: "Wajir West",
        wards: [
          { name: "Adamasajide" },
          { name: "Arbajahan" },
          { name: "Ganyure/Wagalla" },
          { name: "Hadado/Athibohol" }
        ]
      }
    ]
  },
  {
    name: "West Pokot County",
    constituencies: [
      {
        name: "Kacheliba",
        wards: [
          { name: "Alale" },
          { name: "Kapchok" },
          { name: "Kasei" },
          { name: "Kiwawa" },
          { name: "Kodich" },
          { name: "Suam" }
        ]
      },
      {
        name: "Kapenguria",
        wards: [
          { name: "Endugh " },
          { name: "Kapenguria" },
          { name: "Mnagei" },
          { name: "Riwo" },
          { name: "Siyoi" },
          { name: "Sook" }
        ]
      },
      {
        name: "Pokot South",
        wards: [
          { name: "Batei" },
          { name: "Chepareria" },
          { name: "Lelan" },
          { name: "Tapach" }
        ]
      },
      {
        name: "Sigor",
        wards: [
          { name: "Lomut" },
          { name: "Masool" },
          { name: "Sekerr" },
          { name: "Weiwei" }
        ]
      }
    ]
  },
  /*{
    name: "Prisons",
    constituencies: [
      {
        name: "Prisons",
        wards: [
          { name: "Prisons" }
        ]
      }
    ]
  },
  {
    name: "Diaspora",
    constituencies: [
      {
        name: "Diaspora",
        wards: [
          { name: "Diaspora" }
        ]
      }
    ]
  }
]

  {
    name: "Prisons",
    constituencies: [
      { name: "Prisons",
        wards: [
          { name: "Prisons" }
        ]
      }
    ]  
  },
  {
    name: "Diaspora",
    constituencies: [
      { name: "Diaspora",
        wards: [
          { name: "Diaspora" }
        ]
      }
    ]  // Empty array means no constituencies
  }
];
*/
{
  name: "Prisons",
  constituencies: [
    { 
      name: "Prisons",
      wards: [
        { name: "Prisons" }
      ]
    }
  ]  
},
{
  name: "Diaspora",
  constituencies: [
    { 
      name: "Diaspora",
      wards: [
        { name: "Diaspora" }
      ]
    }
  ]  
}
];
