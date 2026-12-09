<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    private array $columns = ['facts', 'symptoms', 'candidates', 'techniques', 'steps', 'recovery', 'faqs'];

    public function up(): void
    {
        Schema::table('services', function (Blueprint $table) {
            foreach ($this->columns as $c) {
                $table->json($c)->nullable();
            }
        });
    }

    public function down(): void
    {
        Schema::table('services', function (Blueprint $table) {
            $table->dropColumn($this->columns);
        });
    }
};
