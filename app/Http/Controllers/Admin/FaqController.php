<?php

namespace App\Http\Controllers\Admin;

use App\Models\Faq;

class FaqController extends ResourceController
{
    protected string $model = Faq::class;

    protected string $slug = 'faqs';

    protected string $label = 'FAQs';

    protected string $singular = 'FAQ';

    protected array $columns = ['question', 'is_published', 'sort'];

    protected function fields(): array
    {
        return [
            ['name' => 'question', 'label' => 'Question', 'type' => 'tr-text', 'required' => true],
            ['name' => 'answer', 'label' => 'Answer', 'type' => 'tr-textarea', 'required' => true],
            ...Fields::publishing(),
        ];
    }
}
