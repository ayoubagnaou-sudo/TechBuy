FROM composer:2.7 AS composer

FROM php:8.1-fpm-bookworm
WORKDIR /var/www

RUN apt-get update \
    && apt-get install -y --no-install-recommends libicu-dev libpq-dev libzip-dev unzip \
    && docker-php-ext-install -j"$(nproc)" intl pdo pdo_mysql zip \
    && rm -rf /var/lib/apt/lists/*

COPY --from=composer:2.7 /usr/bin/composer /usr/local/bin/composer

COPY --chown=www-data:www-data composer.json composer.lock symfony.lock ./
COPY --chown=www-data:www-data bin config migrations public src templates ./
RUN composer install --prefer-dist --no-progress --no-interaction --no-scripts \
    && mkdir -p var && chown www-data:www-data var

USER www-data

EXPOSE 8081
CMD ["php", "-S", "0.0.0.0:8081", "-t", "public"]
