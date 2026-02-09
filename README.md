# MEAN full stack web app za rezervaciju stola u restoranu i narucivanje hrane.
Ova aplikacija podrzava tri grupe korisnika: administratora, konobara i goste.  
  
-  Funkcionalnosti administratora:  
     -  pregled i upravljanje korisnicima(azuriranje podataka, deaktivacija korisnika)
     -  razmatranje zahteva za registraciju novih gostiju
     -  dodavanje novih zaposlenih konobara i definisanja radnog vremena restorana.

-  Funkcionalnosti konobara:  
     -  uvid u svoj profil
     -  razmatranje rezervacija (odobravanje/odbijanje) i biranje stola za rezervaciju.
     -  razmatranje narudzbenica i procena vremena dostave.
     -  statistike(broj gostiju po danima za tog konobara, raspodela gostiju medju konobarima i procesan broj rezervacija u poslednjih godinu dana)

-  Funkcionalnosti gosta:  
     -  uvid u svoj profil
     -  stranica za pregled restorana - mogucnost rezervisanja stola ili narucivanje hrane.
     -  pregled aktuelnih i isteklih rezervacija. Za istekle rezervacije postoji mogucnost ocenjivanja.
     -  pregled prethodnih i aktuelnih narudzbenica.

## Pokretanje projekta
Napomena: pre pokretanja zameniti src foldere u repozitorijumu odgovarajucim src folderima iz raspakovane aplikacije.  
Frontend:
Otvori terminal i predji u frontend direktorijum:  `cd frontend`  
Pokreni Angular server: `ng serve --open`  
Aplikacija ce se automatski otvoriti u pregledacu na http://localhost:4200.  
  
Backend:  
U terminalu predji na backend direktorijum: `cd backend`   
Kompajliraj typescript kod: `tsc`  
Pokreni backend server: `npm run serve`  
