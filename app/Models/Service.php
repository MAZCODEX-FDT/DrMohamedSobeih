<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    use HasTranslations;

    protected $guarded = ['id'];

    protected array $translatable = ['title', 'excerpt', 'body', 'highlights', 'facts', 'symptoms', 'candidates', 'techniques', 'steps', 'recovery', 'faqs', 'seo_title', 'seo_description'];

    protected $casts = ['is_featured' => 'boolean', 'is_published' => 'boolean'];

    public function scopePublished($q)
    {
        return $q->where('is_published', true)->orderBy('sort');
    }
}
