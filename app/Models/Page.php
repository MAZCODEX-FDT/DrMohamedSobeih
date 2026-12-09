<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Model;

class Page extends Model
{
    use HasTranslations;

    protected $guarded = ['id'];

    protected array $translatable = ['title', 'intro', 'body', 'seo_title', 'seo_description'];

    protected $casts = ['is_published' => 'boolean', 'show_in_footer' => 'boolean'];

    public function scopePublished($q)
    {
        return $q->where('is_published', true)->orderBy('sort');
    }
}
