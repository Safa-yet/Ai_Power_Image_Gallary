import { Button, Card, Chip} from "@heroui/react";
import Link from "next/link";
import React from "react";

import { ApiCalling } from "@/Api Calling/ApiCalling";
import CardImg from "@/Components/CardImg";
import Tabs from "@/Components/Tabs";
const AllPage = async({searchParams}) => {

    const {categories} = await searchParams;

      const data = await ApiCalling();
      const res = await fetch('http://localhost:3000/category.json');
      const category = await res.json();
      console.log(category);

      const filterImg = categories? data.filter(photo=>photo.category.toLowerCase() == categories.toLowerCase()) :data;

      console.log("Filter Data",filterImg);
    return (
        <div>
      <h1 className="text-2xl font-bold  my-6">All Images</h1>
      <div className="space-x-2">

      {
        category.map(cat=><Tabs key={cat.id} cat={cat}></Tabs>)
      }
      </div>

      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 my-9">
        {filterImg.map((img) => (
          <CardImg key={img.id} img={img}></CardImg>
        ))}
      </div>
    </div>
    );
};

export default AllPage;