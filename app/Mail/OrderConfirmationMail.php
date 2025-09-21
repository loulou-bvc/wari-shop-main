<?php

namespace App\Mail;

use App\Models\Payment;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class OrderConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Payment $payment) {}

    public function build()
    {
        return $this->subject('Confirmation de votre commande')
            ->view('emails.order_confirmation')
            ->with([
                'payment' => $this->payment,
                'user' => $this->payment->user,
            ]);
    }
}


