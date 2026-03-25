interface Pokemon {
  name:string;
  imgSrc?: string;
}

interface PokemonCardProps {
  pokemon: Pokemon;
}




function PokemonCard({ pokemon } : PokemonCardProps) {

  return (

    <figure>

      <figcaption>
        {pokemon.name}
      </figcaption>

      {pokemon.imgSrc ? (

        <img
          src={pokemon.imgSrc}
          alt={pokemon.name}
        />

      ) : (

        <p>???</p>

      )}

    </figure>

  );
}

export default PokemonCard;