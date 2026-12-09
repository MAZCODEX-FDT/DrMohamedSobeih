<?php

namespace App\Http\Controllers\Admin;

use App\Models\Page;

class PageController extends ResourceController
{
    protected string $model = Page::class;

    protected string $slug = 'pages';

    protected string $label = 'Pages';

    protected string $singular = 'Page';

    protected array $columns = ['title', 'slug', 'show_in_footer', 'is_published', 'sort'];

    protected function fields(): array
    {
        return [
            ['name' => 'title', 'label' => 'Title', 'type' => 'tr-text', 'required' => true],
            ['name' => 'slug', 'label' => 'URL slug', 'type' => 'slug', 'help' => 'The page opens at /ar/p/your-slug and /en/p/your-slug.'],
            ['name' => 'intro', 'label' => 'Intro', 'type' => 'tr-textarea'],
            ['name' => 'body', 'label' => 'Content', 'type' => 'tr-richtext', 'help' => 'Supports Markdown.'],
            ['name' => 'cover', 'label' => 'Cover image', 'type' => 'image'],
            ['name' => 'show_in_footer', 'label' => 'Link in footer', 'type' => 'switch', 'group' => 'Publishing'],
            ...Fields::publishing(),
            ...Fields::seo(),
        ];
    }
}
