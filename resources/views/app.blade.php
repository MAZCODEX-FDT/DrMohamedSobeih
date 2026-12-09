@php
    $meta = $meta ?? null;
    $locale = $meta['locale'] ?? app()->getLocale();
    $dir = $meta['dir'] ?? ($locale === 'ar' ? 'rtl' : 'ltr');
    $isSite = str_starts_with($page['component'] ?? '', 'public/');
@endphp
<!DOCTYPE html>
<html lang="{{ $locale }}" dir="{{ $isSite ? $dir : 'ltr' }}">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#001F5B">

        @if ($meta)
            <title inertia>{{ $meta['title'] }}</title>
            <meta name="description" content="{{ $meta['description'] }}">
            @if (! empty($meta['keywords']))<meta name="keywords" content="{{ $meta['keywords'] }}">@endif
            <link rel="canonical" href="{{ $meta['canonical'] }}">
            @foreach ($meta['alternates'] as $lang => $href)
                <link rel="alternate" hreflang="{{ $lang }}" href="{{ $href }}">
            @endforeach
            <link rel="alternate" hreflang="x-default" href="{{ $meta['alternates']['ar'] }}">
            <meta property="og:type" content="website">
            <meta property="og:locale" content="{{ $locale === 'ar' ? 'ar_EG' : 'en_US' }}">
            <meta property="og:title" content="{{ $meta['title'] }}">
            <meta property="og:description" content="{{ $meta['description'] }}">
            <meta property="og:url" content="{{ $meta['canonical'] }}">
            @if (! empty($meta['image']))<meta property="og:image" content="{{ url($meta['image']) }}">@endif
            <meta name="twitter:card" content="summary_large_image">
            @foreach ($meta['schema'] as $schema)
                <script type="application/ld+json">{!! json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) !!}</script>
            @endforeach
        @else
            <title inertia>{{ config('app.name', 'Laravel') }}</title>
            <meta name="robots" content="noindex">
        @endif

        <link rel="icon" href="/favicon.svg" type="image/svg+xml">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@400;500;600;700;800&family=Fraunces:ital,opsz,wght@0,9..144,300..700;1,9..144,300..600&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">

        @php($ga = $meta ? (\App\Models\Setting::get('seo')['google_analytics'] ?? null) : null)
        @if ($ga)
            <script async src="https://www.googletagmanager.com/gtag/js?id={{ $ga }}"></script>
            <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',@json($ga));</script>
        @endif

        @routes
        @viteReactRefresh
        @vite(['resources/js/app.tsx', "resources/js/pages/{$page['component']}.tsx"])
        @inertiaHead
    </head>
    <body class="{{ $isSite ? 'site' : '' }} font-sans antialiased">
        @inertia
    </body>
</html>
