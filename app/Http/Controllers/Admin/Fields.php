<?php

namespace App\Http\Controllers\Admin;

final class Fields
{
    public static function seo(): array
    {
        return [
            ['name' => 'seo_title', 'label' => 'SEO title', 'type' => 'tr-text', 'group' => 'SEO'],
            ['name' => 'seo_description', 'label' => 'SEO description', 'type' => 'tr-textarea', 'group' => 'SEO'],
        ];
    }

    public static function publishing(): array
    {
        return [
            ['name' => 'is_published', 'label' => 'Published', 'type' => 'switch', 'group' => 'Publishing'],
            ['name' => 'sort', 'label' => 'Order', 'type' => 'number', 'group' => 'Publishing'],
        ];
    }
}
