<?php

// Run locally after migrating. Exports schema and migration history, never customer data.
require __DIR__.'/../vendor/autoload.php';
$app = require __DIR__.'/../bootstrap/app.php';
$app->make(Illuminate\Contracts\Console\Kernel::class)->bootstrap();
$database = Illuminate\Support\Facades\DB::connection();
$tables = ['users', 'listings', 'enquiries', 'password_reset_tokens', 'careers', 'migrations'];
$sql = "-- DaKa World: import into an empty database selected in phpMyAdmin.\n-- No user accounts, passwords, listings or enquiries are included.\n-- No database name is hardcoded: use the database supplied by your host.\nSET NAMES utf8mb4;\n\n";
foreach ($tables as $table) {
    $result = (array) $database->selectOne('SHOW CREATE TABLE `'.$table.'`');
    $create = preg_replace('/ AUTO_INCREMENT=\d+/', '', $result['Create Table']);
    $sql .= $create.";\n\n";
}
foreach ($database->table('migrations')->orderBy('id')->get() as $migration) {
    $sql .= 'INSERT INTO `migrations` (`migration`, `batch`) VALUES ('.$database->getPdo()->quote($migration->migration).', '.(int) $migration->batch.");\n";
}
file_put_contents(__DIR__.'/../database/sql/daka_world_schema.sql', $sql);
echo "Exported database/sql/daka_world_schema.sql\n";
