
import { ApiCalling } from '@/Api Calling/ApiCalling';
import CardImg from '@/Components/CardImg';
import { Button, Card } from '@heroui/react';
import Image from 'next/image';
import React from 'react';

const ImageDetails = async({params}) => {
    const {id} = await params;
  const data  = await ApiCalling();
  const expectedImg = data.find((img)=> img.id == id);


    return (
        <div className='flex justify-center h-[90vh] items-center'>
             <Card className="col-span-12 w-5/12 h-[80vh]  overflow-hidden rounded-3xl lg:col-span-6 aspect-square">
            {/* Background image */}
            <Image
              alt="NEO Home Robot"
              aria-hidden="true"
              fill
              className="absolute inset-0 h-full w-full object-cover"
              src={expectedImg.imageUrl}
            />

            {/* Header */}
            <Card.Header className="z-10 text-white">
              <Card.Title className="text-xs font-semibold tracking-wide text-black/70">
                NEO
              </Card.Title>
              <Card.Description className="text-sm leading-5 font-medium text-black/50">
                Home Robot
              </Card.Description>
            </Card.Header>

            {/* Footer */}
            <Card.Footer className="z-10 mt-auto flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-black">Available soon</div>
                <div className="text-xs text-black/60">Get notified</div>
              </div>
              <Button className="bg-white text-black" size="sm" variant="tertiary">
                Notify me
              </Button>
            </Card.Footer>
          </Card>
            
        </div>
    );
};

export default ImageDetails;