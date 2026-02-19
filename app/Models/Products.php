<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model; 

class Products extends Model
{
    use HasFactory; 

    protected $fillable = [
        'name',
        'user_id',
        'category_id',
        'discription',
        'price'
    ];
    public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    } 
    
    public function categories()
    {
        return $this->belongsTo(Categories::class, 'category_id');
    }  
 
 
  
   
               
}
