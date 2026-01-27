FROM php:8.2-apache-bookworm

# Version: 1.0.2 (Force Rebuild)

# Nuclear MPM fix: Physically delete conflicting MPM mods and enable prefork
RUN find /etc/apache2/mods-enabled -name "mpm_*.load" -not -name "mpm_prefork.load" -delete && \
    find /etc/apache2/mods-enabled -name "mpm_*.conf" -not -name "mpm_prefork.conf" -delete && \
    a2enmod mpm_prefork rewrite

# Install system dependencies for PHP extensions
RUN apt-get update && apt-get install -y \
    default-libmysqlclient-dev \
    zlib1g-dev \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    libicu-dev \
    libzip-dev \
    libonig-dev \
    libkrb5-dev \
    libcurl4-openssl-dev \
    libc-client-dev \
    libxml2-dev \
    && rm -rf /var/lib/apt/lists/*

# Configure and install PHP extensions
RUN docker-php-ext-configure gd --with-freetype --with-jpeg
RUN docker-php-ext-configure imap --with-kerberos --with-imap-ssl
RUN docker-php-ext-install -j$(nproc) \
    mysqli \
    pdo \
    pdo_mysql \
    gd \
    intl \
    zip \
    mbstring \
    curl \
    imap \
    bcmath \
    soap \
    opcache

# Set PHP configuration for SuiteCRM
RUN { \
    echo 'memory_limit = 512M'; \
    echo 'upload_max_filesize = 100M'; \
    echo 'post_max_size = 100M'; \
    echo 'max_execution_time = 600'; \
    echo 'date.timezone = UTC'; \
    echo 'error_reporting = E_ALL & ~E_STRICT & ~E_DEPRECATED & ~E_NOTICE'; \
    echo 'display_errors = Off'; \
    echo 'log_errors = On'; \
    echo 'opcache.memory_consumption=128'; \
    echo 'opcache.interned_strings_buffer=8'; \
    echo 'opcache.max_accelerated_files=10000'; \
    echo 'opcache.revalidate_freq=2'; \
    echo 'opcache.fast_shutdown=1'; \
    echo 'opcache.enable_cli=1'; \
    } > /usr/local/etc/php/conf.d/suitecrm.ini

# Set working directory
WORKDIR /var/www/html

# Copy application files
COPY . /var/www/html/

# Set permissions
RUN chown -R www-data:www-data /var/www/html
RUN chmod -R 755 /var/www/html
RUN chmod -R 775 /var/www/html/cache /var/www/html/custom /var/www/html/modules /var/www/html/themes /var/www/html/data /var/www/html/upload

# Configure Apache
RUN sed -i 's/AllowOverride None/AllowOverride All/g' /etc/apache2/apache2.conf
RUN sed -i 's|/var/www/html|/var/www/html|g' /etc/apache2/sites-available/000-default.conf

# Expose port
EXPOSE 80

RUN echo "Clean Build - Version 1.0.2"

# Start Apache
CMD ["apache2-foreground"]
