import { Chip } from '@heroui/react';
import Link from 'next/link';
import React from 'react';

const Tabs = ({cat}) => {
    return (
        <Link href={`?categories=${cat.name.toLowerCase()}`}>
        <Chip>{cat.name}</Chip>
        </Link>
    );
};

export default Tabs;