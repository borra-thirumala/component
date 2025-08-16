export const Child=(params)=>{
    console.log(params)
    return(
        <>
        <h1>{params.movie.title}</h1>
        <h1>{params.movie.date}</h1>
        <h1>{params.movie.hero.map((name)=>{
            return <h1>{name}</h1>
        })}</h1>
        </>
    )
}