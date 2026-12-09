<?php

namespace App\Http\Controllers\Admin;

use App\Models\GalleryItem;

class GalleryController extends ResourceController
{
    protected string $model = GalleryItem::class;

    protected string $slug = 'gallery';

    protected string $label = 'Gallery';

    protected string $singular = 'Image';

    protected array $columns = ['image', 'title', 'category', 'is_published', 'sort'];

    protected function fields(): array
    {
        return [
            ['name' => 'image', 'label' => 'Image', 'type' => 'image', 'required' => true],
            ['name' => 'title', 'label' => 'Caption', 'type' => 'tr-text'],
            ['name' => 'category', 'label' => 'Category', 'type' => 'select', 'options' => ['clinic' => 'Clinic', 'operating-room' => 'Operating room', 'conference' => 'Conferences & teaching', 'team' => 'Team']],
            ...Fields::publishing(),
        ];
    }
}
