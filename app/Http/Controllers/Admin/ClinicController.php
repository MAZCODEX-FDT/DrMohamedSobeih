<?php

namespace App\Http\Controllers\Admin;

use App\Models\Clinic;

class ClinicController extends ResourceController
{
    protected string $model = Clinic::class;

    protected string $slug = 'clinics';

    protected string $label = 'Clinics';

    protected string $singular = 'Clinic';

    protected array $columns = ['name', 'phone', 'is_published', 'sort'];

    protected function fields(): array
    {
        return [
            ['name' => 'name', 'label' => 'Clinic name', 'type' => 'tr-text', 'required' => true],
            ['name' => 'address', 'label' => 'Address', 'type' => 'tr-textarea', 'required' => true],
            ['name' => 'hours', 'label' => 'Working hours', 'type' => 'tr-text'],
            ['name' => 'phone', 'label' => 'Phone', 'type' => 'text'],
            ['name' => 'map_url', 'label' => 'Google Maps link', 'type' => 'text'],
            ...Fields::publishing(),
        ];
    }
}
