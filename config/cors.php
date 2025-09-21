<?php

return [
    'paths' => ['api/*', 'login', 'logout', 'sanctum/csrf-cookie'],
    'allowed_methods' => ['*'],
    'allowed_origins' => ['http://localhost:5173'], // ✅ correspond exactement à ton front
    'allowed_headers' => ['*'],
    'supports_credentials' => true, // ✅ car tu veux garder les cookies éventuels
];

