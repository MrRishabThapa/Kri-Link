<?php

namespace App\Http\Controllers;

use App\Models\CooperativeUser;
use Exception;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class CooperativeUserController extends Controller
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
            'cooperative_id' => 'required|exists:cooperatives,id',
            // 'is_approved' => 'nullable|boolean',
        ]);

        try {
            $cooperativeUser = new CooperativeUser();
            $cooperativeUser->cooperative_id = $validated['cooperative_id'];
            $cooperativeUser->user_id = Auth::user()->id;
            // $cooperativeUser->is_approved = $validated['is_approved'];
            $cooperativeUser->save();
            // return response()->json([
            //     'status' => 'success',
            //     'message' => 'Cooperative user created successfully.'
            // ], 201);
        } catch (Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Error creating cooperative user: ' . $e->getMessage()
            ], 500);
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
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        try {
            $cooperativeUser = CooperativeUser::find($id);
            $cooperativeUser->is_approved = $request->is_approved;
            $cooperativeUser->save();
            return response()->json([
                'status' => 'success',
                'message' => 'Cooperative user updated successfully.'
            ], 200);
        } catch (Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Error updating cooperative user: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        try {
            $cooperativeUser = CooperativeUser::find($id);
            $cooperativeUser->delete();
            return response()->json([
                'status' => 'success',
                'message' => 'Cooperative user deleted successfully.'
            ], 200);
        } catch (Exception $e) {
            return response()->json([
                'status' => 'error',
                'message' => 'Error deleting cooperative user: ' . $e->getMessage()
            ], 500);
        }
    }
}
