// src/components/controlled-demo.jsx
import { DataGrid } from "../components/data-grid";
import { Navbar } from "../components/navbar";

export function ControlledDemo() {

    const items = ["Home", "Services", "Products", "Contact"];   // navbar menu items

    return (
        <div className="container-fluid">

            <Navbar class='my-2 align-items-center justify-content-between p-2 border border-1 border-secondary'
                brandTitle="My Dashboard" 
                theme="bg-warning" 
                navItems={items}
            />

            <h2>Employee Details</h2>

            <DataGrid  
                caption='Employee Data - Update Aug 2025'
                fields={['FirstName', 'LastName', 'Designation', 'Salary']}
                data={[
                    {FirstName:'Raj', LastName:'Kumar', Designation:'Clerk', Salary:45000},
                    {FirstName:'Kiran', LastName:'Kumar', Designation:'Manager', Salary:75000}
                ]}
            />

            <h2>Product Details</h2>

            <DataGrid
                caption='Products in Offer'
                fields={['Name', 'Price', 'Rating']}
                data={[
                    {Name:'TV', Price:24000, Rating:4.2},
                    {Name:'Mobile', Price:12000, Rating:3.2},
                    {Name:'Watch', Price:3000, Rating:4.9}
                ]}
            />
        </div>
    );
}
