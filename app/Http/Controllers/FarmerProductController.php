<?php

namespace App\Http\Controllers;

use App\Mail\BiddingMail;
use App\Models\FarmerProduct;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Stevebauman\Location\Facades\Location;

class FarmerProductController extends Controller
{


    private $nepalIPs = [

        '27.34.68.0',

        '202.51.76.0',

        '103.1.92.0',

        '110.44.116.0',

        '202.166.193.0',

        '103.153.174.0',

        '103.233.56.0',
    ];

    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $products = FarmerProduct::with('user')->get();
        return Inertia::render('FarmerProduct/Index', [
            'products' => $products
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => 'required|exists:users,id',
            'latitude' => 'required|numeric',
            'longitude' => 'required|numeric',
            'quantity' => 'required|numeric|min:5',
            "product_name" => 'required|string',
            'location' => 'required|string',
            // 'image'=> '',
            'allow_share_location' => 'required|boolean',
        ]);
        if ($request->hasFile('image')) {
            $validated['image'] = $request->file('image')->store('products', 'public');
        }


        // $ip = $this->nepalIPs[array_rand($this->nepalIPs)];


        // $currentUserInfo = Location::get($ip);
        // $validated['latitude'] = $location?->latitude ?? 27.7172; // Default Kathmandu coordinates
        // $validated['longitude'] = $location?->longitude ?? 85.3240;

        FarmerProduct::create($validated);
        // get email from user_id 
        $userMail = User::find($request->user_id)->email;
        Mail::to($userMail)->send(new BiddingMail($userMail));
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
        $farmer = FarmerProduct::with('user')->find($id);
        return Inertia::render('FarmerProduct/Location', [
            'farmer' => $farmer
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id) {}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
