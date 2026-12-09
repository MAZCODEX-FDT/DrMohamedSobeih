<?php

namespace App\Http\Controllers\Admin;

use App\Models\Post;

class PostController extends ResourceController
{
    protected string $model = Post::class;

    protected string $slug = 'posts';

    protected string $label = 'Journal';

    protected string $singular = 'Article';

    protected array $columns = ['cover', 'title', 'category', 'is_published', 'published_at'];

    protected string $defaultOrder = 'created_at';

    protected function fields(): array
    {
        return [
            ['name' => 'title', 'label' => 'Title', 'type' => 'tr-text', 'required' => true],
            ['name' => 'slug', 'label' => 'URL slug', 'type' => 'slug'],
            ['name' => 'category', 'label' => 'Category', 'type' => 'text'],
            ['name' => 'excerpt', 'label' => 'Excerpt', 'type' => 'tr-textarea'],
            ['name' => 'body', 'label' => 'Article', 'type' => 'tr-richtext', 'help' => 'Supports Markdown.'],
            ['name' => 'cover', 'label' => 'Cover image', 'type' => 'image'],
            ['name' => 'is_published', 'label' => 'Published', 'type' => 'switch', 'group' => 'Publishing'],
            ['name' => 'published_at', 'label' => 'Publish date', 'type' => 'datetime', 'group' => 'Publishing'],
            ...Fields::seo(),
        ];
    }
}
