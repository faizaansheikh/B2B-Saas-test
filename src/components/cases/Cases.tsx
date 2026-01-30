import React, { useEffect, useState } from 'react'
import Register from '../Register'
import { fetchCases } from '../api';


function Cases() {
 
   
    const [cases, setCases] = useState<any>([]);
    
   
    useEffect(()=>{
        const data = fetchCases()
        data.forEach((x)=>{
            x.createdAt = new Date(x.createdAt).toLocaleString()
        })
        setCases(data)
    },[])
    return (
        <div className='p-6'>
            <h1 className="text-2xl font-bold mb-4">Cases List</h1>
            <Register data={cases} />
        </div>
    )
}

export default Cases