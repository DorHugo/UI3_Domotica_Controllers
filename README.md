# Domotica Systeem Specificaties

## Startscherm
- Mogelijkheid om in te loggen als **Admin** of **Gebruiker**

---

## Admin Functionaliteiten

### Verdieping Beheren
- **Naam** (Required)
- **Width, Height** → altijd hetzelfde aangezien verdiepingen rechthoekig zijn (Required)
- **X;Y** → positie in de div (Required)
- **Omschrijving** (optioneel)

### Kamers Beheren
- **Naam** (Required)
- **Verdieping** → verwijzing naar verdiep, niet verplicht
- **Width, Height** (Required)
- **X;Y** → positie in de div (Required)
- **Omschrijving** (optioneel)

### Domotica Controls
- **Naam** (Required)
- **Type** (Required)
    - Licht: meerdere per kamer, aan/uit, dimbaar, waarde tussen 0%-100%, default 100%
    - Verwarming: max 1 per kamer, waarde tussen 10-30, default 16
    - Deurslot: enkel op muren, meerdere in 1 kamer mogelijk
    - Audio: max 1 per kamer, waarde tussen 0-20, default 0 (uit), speelt bepaalde playlists
- **UPC code** → max 13 cijfers (Required)
- **Default waarde** (Required)
- **Waarde** (Required)
- **Kamer** → verwijst naar kamer
- **X;Y** → positie in de div (Required)
- **Omschrijving** (optioneel)

### Scene Beheren
- **Naam** (Required)
- **Controls** → lijst van domotica controls (Required)
- **Image** → URL
- **Omschrijving** (optioneel)

### Tijdsloten
- CRUD-functionaliteit om tijdsloten te koppelen aan scènes zodat deze periodiek actief worden (US5)

---

## Gebruiker Functionaliteiten

- Domotica controls kunnen aanpassen, zoeken en filteren  
  → Beschikbaar zowel als dashboard of plattegrond bovenaanzicht
- Zelf scènes aanmaken mogelijk, maar niet gekoppeld aan tijdslot (US5)
- Scènes direct activeren: zowel globale als persoonlijke
- Interface ondersteuning:
    - **Dark mode**
    - **Light mode**
    - **System mode**

---

## Extra Features
*(Nog in te vullen / optioneel)*
