const bcrypt = require("bcryptjs");
const { initDatabase, get, run } = require("./database");

async function seed() {
  await initDatabase();

  const accounts = [
    ["Administratorius", "admin@helpdesk.lt", "Admin123!", "admin"],
    ["Pavyzdinis klientas", "client@helpdesk.lt", "Client123!", "client"]
  ];

  for (const [name, email, password, role] of accounts) {
    if (!get("SELECT id FROM users WHERE email = ?", [email])) {
      run(
        "INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)",
        [name, email, bcrypt.hashSync(password, 10), role]
      );
    }
  }

  console.log("Paskyros paruoštos.");
  console.log("Admin: admin@helpdesk.lt / Admin123!");
  console.log("Klientas: client@helpdesk.lt / Client123!");
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
