<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('careers', function (Blueprint $table) {
            $table->id();
            $table->string('title', 160);
            $table->string('slug', 100)->unique();
            $table->string('department', 160);
            $table->string('location', 160);
            $table->enum('employment_type', ['Full-time', 'Part-time', 'Contract', 'Internship', 'Temporary', 'Volunteer']);
            $table->string('short_description', 400);
            $table->text('description');
            $table->text('responsibilities')->nullable();
            $table->text('qualifications')->nullable();
            $table->text('requirements')->nullable();
            $table->string('application_url', 2048)->nullable();
            $table->text('application_instructions')->nullable();
            $table->date('application_deadline')->nullable();
            $table->enum('status', ['draft', 'published', 'closed', 'archived'])->default('draft');
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            $table->index(['status', 'published_at', 'application_deadline']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('careers');
    }
};
