import React from 'react';
import Category from '../../Home/Category';
import Allnews from '../../Home/Allnews';
import Social from '../../Home/Socail';

const page = async ({params}) => {
    let {id}=await params;
    console.log(id);
    return (
       <div >
        <div className="w-[90vw] mx-auto grid grid-cols-1 md:grid-cols-4 ">
            <div className="grid col-span-1">
                <Category activeid={id}></Category>
            </div>
            <div className="grid col-span-1 md:col-span-2">
                <Allnews activeid={id}></Allnews>
            </div>
            <div className=" col-span-1">
                <Social ></Social>
            </div>
      </div>
        </div>
    );
};

export default page;