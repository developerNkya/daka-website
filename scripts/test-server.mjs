import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawn, spawnSync } from 'node:child_process'

const directory = mkdtempSync(join(tmpdir(), 'daka-tests-'))
const database = join(directory, 'database.sqlite')
writeFileSync(database, '')
const env = { ...process.env, APP_ENV: 'local', APP_URL: 'http://127.0.0.1:5183', DB_CONNECTION: 'sqlite', DB_DATABASE: database, CACHE_STORE: 'array' }
function php(args) {
  const result = spawnSync('php', args, { env, stdio: 'inherit' })
  if (result.status !== 0) { rmSync(directory, { recursive: true }); process.exit(1) }
}
php(['artisan', 'migrate', '--force'])
php(['-r', `
require 'vendor/autoload.php';
$app = require 'bootstrap/app.php';
$app->make(Illuminate\\Contracts\\Console\\Kernel::class)->bootstrap();
$user = new App\\Models\\User(['name'=>'Test Admin','email'=>'admin@example.test','password'=>'Testing password 1234']);
$user->role='admin'; $user->save();
$seller = new App\\Models\\User(['name'=>'Test Supplier','email'=>'supplier@example.test','password'=>'Testing password 1234']);
$seller->role='supplier'; $seller->save();
foreach (['individual','buyer','investor','partner'] as $role) {
 $customer=new App\\Models\\User(['name'=>'Test '.ucfirst($role),'email'=>$role.'@example.test','password'=>'Testing password 1234']);
 $customer->role=$role; $customer->save();
}
foreach (['published','pending'] as $status) {
 $listing = new App\\Models\\Listing(['title'=>'Office desk '.$status,'description'=>'A desk for the office.',
 'category'=>'home','type'=>'sale','location'=>'Dar es Salaam','price'=>50000]);
 $listing->user_id=$seller->id; $listing->status=$status; $listing->published_at=now(); $listing->save();
}
foreach (['published','draft','closed'] as $status) {
 $career = new App\\Models\\Career(['title'=>'Trade Specialist '.$status, 'slug'=>'trade-'.$status, 'department'=>'Commercial',
 'location'=>'Dar es Salaam', 'employment_type'=>'Full-time', 'short_description'=>'Help businesses trade.', 'description'=>'Work with buyers and suppliers.',
 'application_instructions'=>'Contact the recruitment team.', 'status'=>$status]);
 $career->published_at=now(); $career->save();
}
foreach (['expired','future'] as $kind) {
 $career=App\\Models\\Career::where('slug','trade-published')->first()->replicate();
 $career->slug='trade-'.$kind;
 if ($kind==='expired') { $career->application_deadline=now('Africa/Dar_es_Salaam')->subDay()->toDateString(); }
 else { $career->published_at=now()->addDay(); }
 $career->save();
}
`])
const server = spawn('php', ['artisan', 'serve', '--host=127.0.0.1', '--port=5183'], { env, stdio: 'inherit' })
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => server.kill(signal))
server.on('exit', code => { rmSync(directory, { recursive: true, force: true }); process.exit(code ?? 0) })
