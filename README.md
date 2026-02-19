composer create-project laravel/laravel laravel-react
cd laravel-react
cp .env.example .env
php artisan key:generate
APP_URL=http://127.0.0.1:8000

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=laravel_react
DB_USERNAME=root
DB_PASSWORD=
php artisan migrate

npm install
npm install react react-dom react-router-dom
npm install -D @vitejs/plugin-react

one terminal -php artisan serve
second terminal -npm run dev

install-sanctum-command

composer require laravel/sanctum
php artisan sanctum:install

Add JWT / Sanctum

composer require laravel/sanctum
php artisan sanctum:install
php artisan migrate
php artisan optimize:clear
php artisan serve
npm run dev

composer require laravel/sanctum
php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
php artisan migrate
npm install react-bootstrap bootstrap
npm install bootstrap react-bootstrap

php artisan optimize:clear
php artisan cache:clear
php artisan config:clear


