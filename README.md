# Helpdesk — prisijungimo puslapis

Projektas paliktas kaip minimali React prisijungimo sąsaja su Node.js API. Palaikomas tik prisijungimas, sesijos išsaugojimas ir atsijungimas.

## Paleidimas

Projekto šakniniame aplanke:

```powershell
npm run seed
npm run build
npm start
```

Atidarykite `http://localhost:3001`.

## Demo prisijungimai

| El. paštas | Slaptažodis |
|---|---|
| `admin@helpdesk.lt` | `Admin123!` |
| `client@helpdesk.lt` | `Client123!` |

Slaptažodžiai duomenų bazėje saugomi bcrypt maišos pavidalu. `npm run seed` sukuria demo paskyras tik tada, jei jų dar nėra.
