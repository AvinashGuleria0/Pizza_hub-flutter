FROM php:8.3-apache

# Enable required Apache modules
RUN a2enmod rewrite
RUN a2enmod ssl

# Install PHP extensions
RUN apt-get update && apt-get install -y \
    default-libmysqlclient-dev \
    zlib1g-dev \
    libpng-dev \
    libjpeg-dev \
    libfreetype6-dev \
    libicu-dev \
    libzip-dev \
    libonig-dev \
    && rm -rf /var/lib/apt/lists/*

RUN docker-php-ext-configure gd --with-freetype --with-jpeg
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
    openssl \
    json

# Set working directory
WORKDIR /var/www/html

# Copy application files
COPY . /var/www/html/

# Set permissions
RUN chown -R www-data:www-data /var/www/html
RUN chmod -R 755 /var/www/html
RUN chmod -R 775 /var/www/html/cache /var/www/html/custom /var/www/html/modules /var/www/html/themes /var/www/html/data /var/www/html/upload

# Configure Apache
RUN sed -i 's|/var/www/html|/var/www/html|g' /etc/apache2/sites-available/000-default.conf

# Expose port
EXPOSE 80 443

# Start Apache
CMD ["apache2-foreground"]
