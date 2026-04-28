import { Button, Card, Chip } from "@heroui/react";

import Image from "next/image";

import { FaHeart } from "react-icons/fa";

import { CiSaveDown2 } from "react-icons/ci";
import Link from "next/link";


const CardImg = ({img}) => {
    return (
       <Card >
        <div className="relative">
                       <Image src={img.imageUrl} width={600} height={300} alt={img.title} className=" object-cover rounded-lg"></Image>

        </div>
             <Card.Header>
               <Card.Title className="text-lg font-bold">{img.title}</Card.Title>
             </Card.Header>
             <Card.Description className="space-x-2.5">
               <Button variant="tertiary">
                   <FaHeart />
               {img.likes}
             </Button>
               <Button variant="danger">
       <CiSaveDown2 />
               {img.downloads}
             </Button>
             </Card.Description>
            
             <Card.Footer>
              <Link href={`/imgdetails/${img.id}`} className="w-full">
               <Button className='w-full'>View</Button>
              
              </Link>
             </Card.Footer>
              <Chip color="warning" className="absolute top-6 right-5">{img.category}</Chip>
           </Card>
    );
};

export default CardImg;