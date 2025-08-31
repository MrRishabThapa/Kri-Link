<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class BiddingMail extends Mailable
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
        return $this->subject('Mail from Kri-link')->view("bidding");
        // passing directly message 
                
    }
}
