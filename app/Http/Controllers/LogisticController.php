<?php

namespace App\Http\Controllers;

use App\Models\Logistic;
use Illuminate\Http\Request;

class LogisticController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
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
            'transaction_id' => 'required|exists:transactions,id',
            'transport_provider' => 'required|string|max:255',
            'cost' => 'required|numeric|min:0',
            'status' => 'required|in:booked,in_transit,delivered',
        ]);

        Logistic::create($validated);

        return redirect()->back()->with('success', 'Logistic entry created successfully.');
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
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'transaction_id' => 'required|exists:transactions,id',
            'transport_provider' => 'required|string|max:255',
            'cost' => 'required|numeric|min:0',
            'status' => 'required|in:booked,in_transit,delivered',
        ]);

        $logistic = Logistic::findOrFail($id);

        $logistic->update($validated);

        return redirect()->back()->with('success', 'Logistic entry updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $logistic = Logistic::findOrFail($id);
        $logistic->delete();
        return redirect()->back()->with('success', 'Logistic entry deleted successfully.');
    }
}
