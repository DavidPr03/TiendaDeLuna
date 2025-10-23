<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Ejecuta la migración.
     */
    public function up(): void
    {
        Schema::create('resenas', function (Blueprint $table) {
            $table->id();

            // 🔗 Relación opcional con la tabla productos
            $table->foreignId('producto_id')
                ->nullable() // 👈 ahora puede ser nulo
                ->constrained('productos')
                ->onDelete('cascade');

            $table->string('usuario');
            $table->text('comentario')->nullable();
            $table->unsignedTinyInteger('calificacion')->default(5); // 1 a 5 estrellas
            $table->timestamps();
        });
    }

    /**
     * Revierte la migración.
     */
    public function down(): void
    {
        Schema::dropIfExists('resenas');
    }
};
