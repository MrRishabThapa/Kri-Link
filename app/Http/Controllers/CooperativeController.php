<?php

namespace App\Http\Controllers;

use App\Models\Cooperative;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Stevebauman\Location\Facades\Location;

class CooperativeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $cooperative = Cooperative::all();
        return Inertia::render('Cooperative/Index',[
            'userData' => $cooperative
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Cooperative/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'name' => 'required|string',
            'description' => 'nullable|string',
            'address' => 'nullable|string'
        ]);

        // $ip = request()->ip(); 
        // $location = Location::get('"145.58.250.150"');

        try {
            $cooperative = new Cooperative();
            $cooperative->name = $validated['name'];
            $cooperative->description = $validated['description'];
            $cooperative->leader_id = Auth::user()->id;
            $cooperative->address = $validated['address'];
            $cooperative->longitude = "23.59";
            $cooperative->latitude = "45.87";
            $cooperative->save();
            // return response()->json([
            //     'status' => 'success',
            //     'message' => 'Cooperative createdsuccessfully.'
            // ], 201);
        } catch (Exception $e) {
            // return response()->json([
            //     'status' => 'error',
            //     'message' => 'Error creating cooperative: ' . $e->getMessage()
            // ], 500);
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
        $cooperative = Cooperative::find($id);
        return Inertia::render('Cooperative/Edit', [
            'userData' => $cooperative
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $cooperative = Cooperative::find($id);
            $cooperative->name = $request->name;
            $cooperative->description = $request->description;
            $cooperative->address = $request->address;
            $cooperative->longitude = $request->longitude;
            $cooperative->latitude = $request->latitude;
            $cooperative->save();
            // return response()->json([
            //     'status' => 'success',
            //     'message' => 'Cooperative updated successfully.'
            // ], 200);
        } catch (Exception $e) {
            // return response()->json([
            //     'status' => 'error',
            //     'message' => 'Error updating cooperative: ' . $e->getMessage()
            // ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $cooperative = Cooperative::find($id);
            $cooperative->delete();
            return response()->json([
                'status' => 'success',
                'message' => 'Cooperative deleted successfully.'
            ], 200);
        } catch (Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Error deleting cooperative: ' . $e->getMessage()
            ], 500);
        }
    }
}
