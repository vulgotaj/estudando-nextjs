export const metadata = {
    title: "Painel do site",
    description: "Este é o painel demonstrativo do site"
}

export default function DashbordLeayout({
    children,
}: { children: React.ReactNode }) {
    return(
        <>
            <h3>Header do dashboard</h3>
            <br/>

            {children}
        </>
    )
}