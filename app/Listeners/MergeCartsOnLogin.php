<?php
namespace App\Listeners;

use Illuminate\Auth\Events\Login;
use App\Http\Controllers\CartController;

class MergeCartsOnLogin
{
    public function handle(Login $event)
    {
        $cartController = app()->make(CartController::class);
        $cartController->mergeCarts();
    }
}
