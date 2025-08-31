<?php

namespace App\Http\Controllers;

use App\Mail\BiddingMail;
use App\Mail\ConfirmationMail;
use App\Models\Bid;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;

class BidController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $bids = Bid::with(['buyer', 'product'])->get();
        return Inertia::render('Bidding/Index', [
            'bids' => $bids
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create() {}

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        
        // dd($request->all());
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'bid_price' => 'required|numeric',
            'quantity' => 'required|numeric',
        ]);
        $bid = new Bid();
        $bid->product_id = $validated['product_id'];
        $bid->buyer_id = Auth::user()->id;
        $bid->bid_price = $validated['bid_price'];
        $bid->quantity = $validated['quantity'];
        $bid->status = 'pending';
        $bid->save();
        if ($bid) {
            Mail::to('nabinghimire441@gmail.com')->send(new BiddingMail($bid));
        }

    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $bid = Bid::with(['buyer', 'product'])->findOrFail($id);
        return Inertia::render('Bidding/Edit', [
            'bid' => $bid
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        // dd($request->all());

        $bid = Bid::findOrFail($id);
        $bid->status = $request->status;
        $bid->update();

        Mail::to('nabinghimire441@gmail.com')->send(new BiddingMail($bid));


        if ($bid->status === 'accepted') {
            // store order in the transaction table

            $transaction = new Transaction();
            $transaction->bid_id = $bid->id;
            $transaction->cooperative_id = $bid->cooperative_id;
            $transaction->final_price = $bid->bid_price*$bid->quantity;
            $transaction->platform_fee = $bid->bid_price*$bid->quantity*0.05;
            $transaction->payment_status = 'pending';
            $transaction->save();
        }

        // return redirect()->back()->with('success', 'Bid updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $bid = Bid::findOrFail($id);
        $bid->delete();
        return redirect()->back()->with('success', 'Bid deleted successfully.');
    }
}
