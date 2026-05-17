import Navbar from '@/Component/Shared/Navbar';
import React from 'react';

const Authlayout = ({children}) => {
    return (
        <div>
            <Navbar></Navbar>
            {children}
        </div>
    );
};

export default Authlayout;