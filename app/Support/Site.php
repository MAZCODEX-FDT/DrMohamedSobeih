<?php

namespace App\Support;

use App\Models\Setting;
use Illuminate\Support\Facades\Storage;

/**
 * Localizes the CMS settings for the public site and builds SEO meta.
 */
class Site
{
    public static function t(mixed $value, ?string $locale = null): mixed
    {
        $locale ??= app()->getLocale();
        if (is_array($value) && (array_key_exists('en', $value) || array_key_exists('ar', $value)) && count(array_diff(array_keys($value), ['en', 'ar'])) === 0) {
            return $value[$locale] ?? $value['en'] ?? $value['ar'] ?? null;
        }
        if (is_array($value)) {
            return array_map(fn ($v) => static::t($v, $locale), $value);
        }

        return $value;
    }

    public static function media(?string $path): ?string
    {
        if (! $path) {
            return null;
        }
        if (str_starts_with($path, 'http') || str_starts_with($path, '/')) {
            return $path;
        }

        return Storage::disk('public')->url($path);
    }

    /** Settings flattened to the current locale, with media paths resolved. */
    public static function settings(): array
    {
        $s = static::t(Setting::allCached());
        if (isset($s['doctor']['photo'])) {
            $s['doctor']['photo'] = static::media($s['doctor']['photo']);
        }
        if (isset($s['doctor']['logo'])) {
            $s['doctor']['logo'] = static::media($s['doctor']['logo']);
        }
        if (isset($s['doctor']['portrait'])) {
            $s['doctor']['portrait'] = static::media($s['doctor']['portrait']);
        }
        if (isset($s['seo']['og_image'])) {
            $s['seo']['og_image'] = static::media($s['seo']['og_image']);
        }

        return $s;
    }

    public static function meta(?string $title = null, ?string $description = null, ?string $image = null, array $extraSchema = []): array
    {
        $s = static::settings();
        $locale = app()->getLocale();
        $siteTitle = $s['seo']['title'] ?? ($s['doctor']['name'] ?? config('app.name'));
        $path = request()->path();
        $rest = preg_replace('#^(ar|en)(/|$)#', '', $path);

        $schema = array_filter([
            '@context' => 'https://schema.org',
            '@type' => 'Physician',
            'name' => $s['doctor']['name'] ?? null,
            'description' => $s['seo']['description'] ?? null,
            'medicalSpecialty' => 'Surgical',
            'image' => $s['doctor']['photo'] ?? null,
            'telephone' => $s['contact']['phone'] ?? null,
            'email' => $s['contact']['email'] ?? null,
            'url' => url($locale),
            'address' => ['@type' => 'PostalAddress', 'addressLocality' => 'Giza', 'addressCountry' => 'EG'],
        ]);

        return [
            'title' => $title ? "$title | $siteTitle" : $siteTitle,
            'description' => $description ?: ($s['seo']['description'] ?? ''),
            'keywords' => $s['seo']['keywords'] ?? '',
            'image' => $image ?: ($s['seo']['og_image'] ?? $s['doctor']['photo'] ?? null),
            'locale' => $locale,
            'dir' => $locale === 'ar' ? 'rtl' : 'ltr',
            'canonical' => url($path),
            'alternates' => [
                'en' => url('en'.($rest ? "/$rest" : '')),
                'ar' => url('ar'.($rest ? "/$rest" : '')),
            ],
            'schema' => array_values(array_filter([$schema, $extraSchema ?: null])),
        ];
    }
}
