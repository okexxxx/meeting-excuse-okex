import fs from 'node:fs';
import path from 'node:path';

// Funny because it anthropomorphizes a toaster and invents a fake legal obligation over toast.
const excuse =
  'My toaster summoned me to an emergency bread tribunal — my presence is legally required.';

const targets = ['/output/entry.txt', './entry.txt'];

let ok = false;
for (const target of targets) {
  try {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, excuse, 'utf8');
    console.log(`Tersimpan di ${target}`);
    ok = true;
    break;
  } catch (err) {
    console.log(`Gagal menulis ${target}: ${(err as Error).message}`);
  }
}

if (!ok) {
  console.error('Tidak ada lokasi yang bisa ditulis.');
  process.exit(1);
}
