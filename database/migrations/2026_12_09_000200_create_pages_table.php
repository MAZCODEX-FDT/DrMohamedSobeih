<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pages', function (Blueprint $t) {
            $t->id();
            $t->string('slug')->unique();
            $t->json('title');
            $t->json('intro')->nullable();
            $t->json('body')->nullable();
            $t->string('cover')->nullable();
            $t->boolean('show_in_footer')->default(true);
            $t->boolean('is_published')->default(true);
            $t->unsignedInteger('sort')->default(0);
            $t->json('seo_title')->nullable();
            $t->json('seo_description')->nullable();
            $t->timestamps();
        });

        Schema::table('testimonials', function (Blueprint $t) {
            $t->string('phone')->nullable()->after('name');
            $t->boolean('submitted_online')->default(false)->after('is_published');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pages');
        Schema::table('testimonials', fn (Blueprint $t) => $t->dropColumn(['phone', 'submitted_online']));
    }
};
