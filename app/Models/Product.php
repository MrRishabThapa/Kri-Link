<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
    protected $fillable = [
        'name',
        'cooperative_id',
        'quantity',
        'base_price',
        'sale_price',
        'status',
        'image',
    ];

    public function cooperative()
    {
        return $this->belongsTo(Cooperative::class);
    }
}
