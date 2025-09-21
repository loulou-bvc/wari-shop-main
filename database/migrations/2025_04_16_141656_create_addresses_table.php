<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('addresses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->enum('type', ['shipping', 'billing'])->default('shipping');
            $table->string('civility')->nullable(); // Mme / M.
            $table->string('first_name');
            $table->string('last_name');
            $table->string('zip_code');
            $table->string('city');
            $table->string('line1');
            $table->string('line2')->nullable();
            $table->string('country')->default('France');
            $table->string('phone')->nullable();
            $table->string('company')->nullable();
            $table->string('delivery_instructions')->nullable();
            $table->boolean('is_default')->default(false);
            $table->timestamps();
        });
    }


    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('addresses');
    }
};
