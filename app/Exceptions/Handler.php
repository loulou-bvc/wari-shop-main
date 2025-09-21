<?php
namespace App\Exceptions;
use Exception;

class Handler extends Exception
{
    protected $dontFlash = [
        'current_password',
        'password',
        'password_confirmation',
        'cart', // Conservez les données du panier
    ];
}
