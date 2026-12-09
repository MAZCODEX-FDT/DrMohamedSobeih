<?php

namespace App\Models;

use App\Models\Concerns\HasTranslations;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    use HasTranslations;

    protected $guarded = ['id'];

    protected array $translatable = ['procedure', 'quote'];

    protected $casts = ['is_published' => 'boolean', 'submitted_online' => 'boolean'];

    public function scopePublished($q)
    {
        return $q->where('is_published', true)->orderBy('sort');
    }
}
