<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\TicketMessage;
use App\Models\SupportTicket;
use App\Models\User;

class TicketMessageFactory extends Factory
{
    protected $model = TicketMessage::class;

    public function definition(): array
    {
        return [
            'support_ticket_id' => SupportTicket::factory(),
            'user_id' => User::factory(),
            'sender_type' => $this->faker->randomElement(['user', 'admin','bot']),
            'message' => $this->faker->paragraph(),
            'subject' => $this->faker->sentence(),
            'status' => $this->faker->randomElement(['open', 'closed', 'pending']),

        ];
    }
}
