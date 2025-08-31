<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class RejectionMail extends Mailable
{
    use Queueable, SerializesModels;

    public $bidding;

    /**
     * Create a new message instance.
     *
     * @return void
     */
    public function __construct($bidding)
    {
        $this->bidding = $bidding;
    }

    /**
     * Build the message.
     *
     * @return $this
     */
    public function build()
    {
        return $this->subject('Mail from Kri-link')->view("reject");
        // passing directly message 

    }
}
