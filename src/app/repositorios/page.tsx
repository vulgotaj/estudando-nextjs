"use client"

import { useState, useEffect } from 'react';

interface DataProps{
  id: number;
  name: string;
  full_name: string;
  owner:{
    login: string;
    id: number;
    avatar_url: string;
    url: string;
  }
}

async function delayFetch(url: string, delay: number) {
    await new Promise(resolve => setTimeout(resolve, delay));
    const response = await fetch(url);
    return response.json();
}

async function getData() {
    const data = await delayFetch("https://api.github.com/users/devfraga/repos", 2000);
    return data;
}

export default function Repositorios() {
    const [data, setData] = useState<DataProps[]>([]);

    useEffect(() => {
        function getData(){
            fetch("https://api.github.com/users/devfraga/repos")
            .then( response => response.json() )
            .then( data => {
                setData(data);
            });
        }
        getData();
    }, [])

    return(
        <div>
            <h1>Repositórios</h1>

            <h3>Meus repositórios</h3>

            {data.map((item) => (
                <div key={item.id}>
                <strong>Repositório: {item.name}</strong><br/>
                </div>
            ))}
        </div>
    )
}