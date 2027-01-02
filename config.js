/* ✎ EDIT ME — fill these in when you're ready. Save photos inside the "photos" folder. */
window.CONFIG = {
  // Main baby picture on the first page (put the file in /photos).
  // Photos are never cropped — the frame always fits the picture.
  mainPhoto: "photos/maria-ysabel.jpeg",

  // Little Moments pictures: 6 per page, uncropped. Save them in /photos as 1.jpeg ... 12.jpeg
  gallery: Array.from({length:12},(_,i)=>`photos/${i+1}.jpeg`),

  // Godparents — names only (no photos). role: "Ninang" or "Ninong".
  // Each group gets its own page(s) — up to 10 names per page, split evenly — so nothing scrolls.
  // Leave the list empty [] to show "coming soon" placeholders.
  godparents: [
  {role:"Ninang", name:"Shaina Mae Meguiso"},
  {role:"Ninang", name:"Shaira Carcueva"},
  {role:"Ninang", name:"Justine Cake Salcor"},
  {role:"Ninang", name:"Angel Bisnar"},
  {role:"Ninang", name:"Maurinne Gabato"},
  {role:"Ninang", name:"Kreza Mae DanDan"},
  {role:"Ninang", name:"Mariah Kreselle Gonzaga"},
  {role:"Ninang", name:"Benjielyn Gamil"},
  {role:"Ninang", name:"Elaine Mae Cabatlao"},
  {role:"Ninang", name:"Russel Joy Idul"},
  {role:"Ninang", name:"Shiela Marie Gonzales"},
  {role:"Ninang", name:"Reanna Megrino"},
  {role:"Ninang", name:"Daniela Migullas"},
  {role:"Ninang", name:"Judy Ann Ladroma"},
  {role:"Ninang", name:"Josephine Visagar"},
  {role:"Ninang", name:"Jonaza Crizaldo"},
  {role:"Ninang", name:"Emilyn Morales"},
  {role:"Ninang", name:"Sharielle Aya Valer"},
  {role:"Ninang", name:"Novalyn Palisoc"},
  {role:"Ninang", name:"Rosebel Dafon"},
  {role:"Ninang", name:"Jill Jabla"},
  {role:"Ninang", name:"Corazon Abaa"},
  {role:"Ninang", name:"Jessa Bolanio"},
  {role:"Ninang", name:"Jonnah Gabunan"},
  {role:"Ninang", name:"Xysha Obera"},
  {role:"Ninang", name:"Rica Honculada Rendon"},
  {role:"Ninang", name:"Mary Joy Hepgano"},
  {role:"Ninang", name:"Gracelchen Ave"},
  {role:"Ninang", name:"Judy Mae Dabalos"},
  {role:"Ninang", name:"Angela Migullas"},
  {role:"Ninang", name:"Sheena Sevilla"},
  {role:"Ninang", name:"Wenchelle Sagne"},
  {role:"Ninang", name:"Lhove Nakila"},
  {role:"Ninang", name:"Gladys Gemino"},
  {role:"Ninong", name:"Bryan Nuenay"},
  {role:"Ninong", name:"Mark Lloyd Dasok"},
  {role:"Ninong", name:"Koy Landa"},
  {role:"Ninong", name:"Jenery Lausa"},
  {role:"Ninong", name:"Christian Panilag"},
  {role:"Ninong", name:"John Lloyd Laluces"},
  {role:"Ninong", name:"Jun Roger Rates"},
  {role:"Ninong", name:"Joyly Urios"},
  {role:"Ninong", name:"Rence Plaza"},
  {role:"Ninong", name:"Jojo Domingo"},
  {role:"Ninong", name:"Christian Bagalay"},
  {role:"Ninong", name:"Jimuel Morente"},
  {role:"Ninong", name:"Joel Libunao"},
  {role:"Ninong", name:"Boyet Libunao"},
  {role:"Ninong", name:"Greffine Ruelan"},
  {role:"Ninong", name:"Kim Owanes"},
  {role:"Ninong", name:"Carlo Rates"},
  {role:"Ninong", name:"Mark Ponce"},
  {role:"Ninong", name:"Marlon Serrano"},
  {role:"Ninong", name:"Niño Devivar"},
  {role:"Ninong", name:"Rolly Dapar Jr."},
  {role:"Ninong", name:"Christian Rea"},
  {role:"Ninong", name:"Mark Christian Alfaro"},
  {role:"Ninong", name:"Stephen Karl Villaluz"},
  {role:"Ninong", name:"Ariel Tubo"},
  {role:"Ninong", name:"Lymuel Bausing"},
  {role:"Ninong", name:"Jay Diegas"},
  {role:"Ninong", name:"Reggie Manugas"},
  {role:"Ninong", name:"Isagane Torino Abanera"},
  {role:"Ninong", name:"Joe Wagner"},
  {role:"Ninong", name:"Adones Tormis Mangubat"}
  ],

  // Google Maps link — searches the exact chapel address.
  // For a precise pin, open the chapel in Google Maps > Share > Copy link, and paste it here instead.
  mapLink: "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Sto. Niño Chapel, Prk 1A, Pasian, Monkayo, Davao de Oro, Philippines")
};
