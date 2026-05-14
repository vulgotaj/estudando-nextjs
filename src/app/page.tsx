import { OwnerRepo } from '@/components/OwnerRepo';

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

async function getData(){
  const response = await fetch("https://api.github.com/users/devfraga/repos", { next: { revalidate: 1200 } })

  return response.json()
}

export default async function Home() {
  const data: DataProps[] = await getData();

  console.log(data);

  return(
    <main>
      <h1>Página home</h1>
      <span>Bem vindo a página home</span>
      <br/>

      <h3>Meus repositórios</h3>

      {data.map((item) => (
        <div key={item.id}>
          <strong>Repositório: {item.name}</strong><br/>
          <OwnerRepo
            avatar_url={item.owner.avatar_url}
            name={item.owner.login}
          />
        </div>
      ))}
    </main>
  )
}