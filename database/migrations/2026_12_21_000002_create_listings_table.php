<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('listings', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->restrictOnDelete();
            $table->string('title', 160);
            $table->text('description');
            $table->string('category', 60)->index();
            $table->enum('type', ['sale', 'rent', 'wanted', 'service']);
            $table->string('location', 160);
            $table->decimal('price', 12, 2)->nullable();
            $table->string('image_path')->nullable();
            $table->enum('status', ['draft', 'pending', 'published', 'rejected', 'closed'])->default('draft');
            $table->text('review_note')->nullable();
            $table->timestamp('published_at')->nullable();
            $table->timestamps();
            $table->index(['status', 'published_at']);
            $table->index(['user_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('listings');
    }
};
