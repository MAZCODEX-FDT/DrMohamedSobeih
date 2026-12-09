<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Model;

class GalleryItem extends Model
{
    use HasTranslations;

    protected $guarded = ['id'];

    protected array $translatable = ['title'];

    protected $casts = ['is_published' => 'boolean'];

    public function scopePublished($q)
    {
        return $q->where('is_published', true)->orderBy('sort');
    }
}
