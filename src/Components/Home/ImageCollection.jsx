import { Button, Card, Chip } from "@heroui/react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaHeart } from "react-icons/fa";
import { CiSaveDown2 } from "react-icons/ci";
import CardImg from "../CardImg";
import { ApiCalling } from "@/Api Calling/ApiCalling";

const ImageCollection = async () => {
  const data = await ApiCalling();

  return (
    <div className="mb-6">
      <h1 className="text-2xl font-bold  my-6">Top Genaration</h1>
      <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-5 my-9">
        {data.slice(0, 8).map((img) => (
          <CardImg key={img.id} img={img}></CardImg>
        ))}
      </div>
      <Link href="/all-img">
        <Button size="lg">See More</Button>
      </Link>
    </div>
  );
};

export default ImageCollection;
