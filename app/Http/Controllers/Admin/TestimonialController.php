<?php

namespace App\Http\Controllers\Admin;

use App\Models\Testimonial;

class TestimonialController extends ResourceController
{
    protected string $model = Testimonial::class;

    protected string $slug = 'testimonials';

    protected string $label = 'Testimonials';

    protected string $singular = 'Testimonial';

    protected array $columns = ['name', 'procedure', 'rating', 'submitted_online', 'is_published', 'sort'];

    protected function fields(): array
    {
        return [
            ['name' => 'name', 'label' => 'Patient name (as approved)', 'type' => 'text', 'required' => true],
            ['name' => 'phone', 'label' => 'Phone (private, never shown)', 'type' => 'text'],
            ['name' => 'submitted_online', 'label' => 'Sent from the website', 'type' => 'switch', 'group' => 'Publishing', 'help' => 'Reviews sent by patients arrive unpublished. Check them, then switch Published on.'],
            ['name' => 'procedure', 'label' => 'Procedure', 'type' => 'tr-text'],
            ['name' => 'quote', 'label' => 'Testimonial', 'type' => 'tr-textarea', 'required' => true],
            ['name' => 'rating', 'label' => 'Rating (1-5)', 'type' => 'select', 'options' => ['5' => '5 stars', '4' => '4 stars', '3' => '3 stars', '2' => '2 stars', '1' => '1 star']],
            ...Fields::publishing(),
        ];
    }
}
