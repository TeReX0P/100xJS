const fs = require('fs');
const data = fs.readFileSync("users.json");
const users = JSON.parse(data);
let emails =" ";
for (let i = 0; i < users.length; i++) {
    emails += users[i].email + "\n";
}
fs.writeFileSync("emails.txt", emails);