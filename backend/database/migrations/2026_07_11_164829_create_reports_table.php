<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
        Schema::create('reports', function (Blueprint $table) {

    $table->id();

    $table->string('title');

    $table->longText('description');

    $table->string('category');

    $table->enum('priority', [
        'Faible',
        'Moyenne',
        'Élevée',
        'Critique'
    ]);

    $table->enum('status', [
        'Ouvert',
        'En cours',
        'Résolu',
    ])->default('Ouvert');


    $table->foreignId('employee_id')
    ->constrained('users')
    ->cascadeOnDelete();

$table->foreignId('chef_id')
    ->nullable()
    ->constrained('users')
    ->nullOnDelete();

$table->foreignId('assigned_to_id')
    ->nullable()
    ->constrained('users')
    ->nullOnDelete();

$table->foreignId('assigned_by_id')
    ->nullable()
    ->constrained('users')
    ->nullOnDelete();

$table->foreignId('department_id')
    ->constrained()
    ->cascadeOnDelete();

    $table->timestamps();

});
    }

    public function down(): void
    {
        Schema::dropIfExists('reports');
    }
};