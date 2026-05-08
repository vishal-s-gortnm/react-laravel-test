<?php
namespace Database\Seeders;
use App\Models\Product;
use Illuminate\Database\Seeder;
class ProductSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Product::query()->insert(
            [
            [
                'img' => 'https://images.unsplash.com/photo-1542291026-7eec264c27ff',
                'brand' => 'Nike',
                'title' => 'Nike Air Max Pulse',
                'rating' => 4.5,
                'reviews' => 128,
                'sellPrice' => 5499.00,
                'orders' => '340',
                'mrp' => '7499',
                'discount' => 27,
                'category' => 'men',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'img' => 'https://images.unsplash.com/photo-1463100099107-aa0980c362e6',
                'brand' => 'Puma',
                'title' => 'Puma Softride Enzo Evo',
                'rating' => 4.2,
                'reviews' => 96,
                'sellPrice' => 3999.00,
                'orders' => '215',
                'mrp' => '5999',
                'discount' => 33,
                'category' => 'women',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]
        );
    }
}