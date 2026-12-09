<?php

namespace App\Models\Concerns;

/**
 * Bilingual JSON columns stored as {"en": "...", "ar": "..."}.
 * Models list them in $translatable; they are cast to arrays.
 */
trait HasTranslations
{
    public function initializeHasTranslations(): void
    {
        foreach ($this->translatable ?? [] as $field) {
            $this->mergeCasts([$field => 'array']);
        }
    }

    public function tr(string $field, ?string $locale = null): string|array|null
    {
        $value = $this->getAttribute($field);
        if (! is_array($value)) {
            return $value;
        }
        $locale ??= app()->getLocale();
        $pick = fn (array $v) => $v[$locale] ?? $v['en'] ?? $v['ar'] ?? null;

        // Bilingual lists: [{en, ar}, ...] -> ['...', ...]
        if (array_is_list($value)) {
            return array_values(array_filter(array_map(fn ($item) => is_array($item) ? $pick($item) : $item, $value), 'filled'));
        }

        return $pick($value);
    }

    /** Flatten translatable fields to the given locale for public props. */
    public function localized(?string $locale = null, array $only = []): array
    {
        $data = $this->attributesToArray();
        foreach ($this->translatable ?? [] as $field) {
            $data[$field] = $this->tr($field, $locale);
        }

        return $only ? array_intersect_key($data, array_flip($only)) : $data;
    }
}
