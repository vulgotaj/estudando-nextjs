"use client";

import { useEffect } from 'react';
import Link from 'next/link';

const Error = ({ error, reset }: { error: Error; reset: () => void }) => {
    useEffect(() => {
        console.log(error);
    }, [error]);

    return(
        <div>
            <h2>Ops... Algo deu errado!</h2>
            <Link href="/">Voltar para a página inicial</Link>
        </div>
    )
}

export default Error;