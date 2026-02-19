<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class EmployeeController extends Controller
{
    //

    public function index()
    {
        $employees = Employee::paginate(10);
        return view('index', compact('employees'));
    }

    public function exportCSV()
    {
        $filename = 'employee-data.csv';
    
        $headers = [
            'Content-Type' => 'text/csv',
            'Content-Disposition' => "attachment; filename=\"$filename\"",
            'Pragma' => 'no-cache',
            'Cache-Control' => 'must-revalidate, post-check=0, pre-check=0',
            'Expires' => '0',
        ];
    
        return response()->stream(function () {
            $handle = fopen('php://output', 'w');
    
            // Add CSV headers
            fputcsv($handle, [
                'First Name',
                'Last Name',
                'Email',
                'Phone Number',
                'Date of Birth',
                'Gender',
                'Address',
                'Salary',
                'Skills'
            ]);
    
             // Fetch and process data in chunks
            Employee::chunk(25, function ($employees) use ($handle) {
                foreach ($employees as $employee) {
             // Extract data from each employee.
                    $data = [
                        isset($employee->first_name)? $employee->first_name : '',
                        isset($employee->last_name)? $employee->last_name : '',
                        isset($employee->email)? $employee->email : '',
                        isset($employee->phone)? $employee->phone : '',
                        isset($employee->date_of_birth)? $employee->date_of_birth : '',
                        isset($employee->gender)? $employee->gender : '',
                        isset($employee->address)? $employee->address : '',
                        isset($employee->basic_salary)? $employee->basic_salary : '',
                        isset($employee->skills)? implode(", ", json_decode($employee->skills)) : '',
                    ];
    
             // Write data to a CSV file.
                    fputcsv($handle, $data);
                }
            });
    
            // Close CSV file handle
            fclose($handle);
        }, 200, $headers);
    }

    
    


}
