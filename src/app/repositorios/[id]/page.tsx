interface PageDetailProps{
    params:{
        id: string;
    }
}

async function getData(id: string){
    const response = await fetch(`https://api.github.com/users/devfraga/repos/${id}`)
    return response.json()
}

export default function RepositorioId({ params }: PageDetailProps){
    const data = getData(params.id);

    return(
        <div>
            <h1>Página detalhes do repositório {params.id}</h1>
        </div>
    )
}