<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('settings', function (Blueprint $t) {
            $t->id();
            $t->string('key')->unique();
            $t->json('value')->nullable();
            $t->timestamps();
        });

        Schema::create('services', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->json('title');
            $t->json('excerpt')->nullable();
            $t->json('body')->nullable();
            $t->json('highlights')->nullable();
            $t->string('icon')->nullable();
            $t->string('image')->nullable();
            $t->boolean('is_featured')->default(true);
            $t->boolean('is_published')->default(true);
            $t->unsignedInteger('sort')->default(0);
            $t->json('seo_title')->nullable();
            $t->json('seo_description')->nullable();
            $t->timestamps();
        });

        Schema::create('clinics', function (Blueprint $t) {
            $t->id();
            $t->json('name');
            $t->json('address');
            $t->json('hours')->nullable();
            $t->string('phone')->nullable();
            $t->string('map_url')->nullable();
            $t->boolean('is_published')->default(true);
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });

        Schema::create('testimonials', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->json('procedure')->nullable();
            $t->json('quote');
            $t->unsignedTinyInteger('rating')->default(5);
            $t->boolean('is_published')->default(true);
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });

        Schema::create('faqs', function (Blueprint $t) {
            $t->id();
            $t->json('question');
            $t->json('answer');
            $t->boolean('is_published')->default(true);
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });

        Schema::create('posts', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->json('title');
            $t->json('excerpt')->nullable();
            $t->json('body')->nullable();
            $t->string('cover')->nullable();
            $t->string('category')->nullable();
            $t->boolean('is_published')->default(false);
            $t->timestamp('published_at')->nullable();
            $t->json('seo_title')->nullable();
            $t->json('seo_description')->nullable();
            $t->timestamps();
        });

        Schema::create('gallery_items', function (Blueprint $t) {
            $t->id();
            $t->json('title')->nullable();
            $t->string('image');
            $t->string('category')->nullable();
            $t->boolean('is_published')->default(true);
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });

        Schema::create('appointments', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('phone');
            $t->string('email')->nullable();
            $t->foreignId('clinic_id')->nullable()->constrained()->nullOnDelete();
            $t->foreignId('service_id')->nullable()->constrained()->nullOnDelete();
            $t->date('preferred_date')->nullable();
            $t->string('preferred_period')->nullable();
            $t->text('message')->nullable();
            $t->string('status')->default('new');
            $t->text('admin_notes')->nullable();
            $t->string('locale', 5)->default('ar');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['appointments', 'gallery_items', 'posts', 'faqs', 'testimonials', 'clinics', 'services', 'settings'] as $table) {
            Schema::dropIfExists($table);
        }
    }
};
