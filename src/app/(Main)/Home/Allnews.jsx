import Newscard from '@/Component/Newscard';
import React from 'react';

const Allnews =async ({activeid}) => {
    let data=await fetch(`https://openapi.programming-hero.com/api/news/category/${activeid}`);
    data= await data.json();
    data=data.data;
    console.log(data);
    return (
        <div className='grid grid-cols-1 gap-[20px] mt-[80px]'>
            {
              data.map(res=><Newscard key={res._id} data={res}></Newscard>)
            }
        </div>
    );
};

export default Allnews;