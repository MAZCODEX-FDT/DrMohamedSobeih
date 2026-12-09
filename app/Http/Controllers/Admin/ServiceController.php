<?php

namespace App\Http\Controllers\Admin;

use App\Models\Service;

class ServiceController extends ResourceController
{
    protected string $model = Service::class;

    protected string $slug = 'services';

    protected string $label = 'Services';

    protected string $singular = 'Service';

    protected array $columns = ['image', 'title', 'slug', 'is_published', 'sort'];

    protected function fields(): array
    {
        return [
            ['name' => 'title', 'label' => 'Title', 'type' => 'tr-text', 'required' => true],
            ['name' => 'slug', 'label' => 'URL slug', 'type' => 'slug', 'help' => 'Leave empty to generate from the English title.'],
            ['name' => 'excerpt', 'label' => 'Short description', 'type' => 'tr-textarea'],
            ['name' => 'body', 'label' => 'Full page content', 'type' => 'tr-richtext', 'help' => 'Supports Markdown: ## headings, **bold**, - lists.'],
            ['name' => 'highlights', 'label' => 'Key benefits', 'type' => 'tr-list'],
            ['name' => 'icon', 'label' => 'Icon', 'type' => 'select', 'options' => ['laser' => 'Laser', 'scale' => 'Weight / bariatric', 'intestine' => 'Colorectal', 'shield' => 'Hernia', 'droplet' => 'Gallbladder', 'stethoscope' => 'Consultation', 'scope' => 'Laparoscopy', 'heart' => 'Care']],
            ['name' => 'image', 'label' => 'Cover image', 'type' => 'image'],
            ['name' => 'is_featured', 'label' => 'Show on home page', 'type' => 'switch', 'group' => 'Publishing'],
            ...Fields::publishing(),
            ...Fields::seo(),
        ];
    }
}
