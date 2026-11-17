import { useGetPokemonById } from 'src/apollo/queries/apollo-hooks';
import { StatLabel, StatsRange } from 'src/apollo/types';
import { Image as Img, StatBar, TitleH1 } from 'src/components/ui';
import { dataValidation } from 'src/utils';
import styled from 'styled-components';

type Props = {
  id?: number;
  statsRange: StatsRange;
};

export const CurrentPokemonCard = ({ id, statsRange }: Props): JSX.Element => {
  const { data } = useGetPokemonById({ id });

  const pokemon = data?.pokemon.at(0);
  const image = pokemon?.pokemonsprites.at(0)?.sprites;
  const description = pokemon?.pokemonspecy.pokemonspeciesflavortexts.at(0)?.flavor_text;

  return (
    <Content>
      <ImageBox data-empty={!pokemon}>{image && <Image src={image} />}</ImageBox>
      <Info>
        <NameTitle data-empty={!pokemon} ellipsis capitalize>
          {pokemon?.name}
        </NameTitle>
        <Description data-empty={!pokemon}>{description}</Description>
        <StatList>
          {dataValidation(pokemon?.pokemonstats, 6).map((stat, idx) => (
            <div key={stat?.stat.id ?? `load-${idx}`}>
              <StatBar
                title={stat ? StatLabel[stat.stat.name] : ''}
                baseStat={stat?.base_stat}
                maxStat={stat && statsRange[stat.stat.name].max}
                isEmptyData={!stat}
              />
            </div>
          ))}
        </StatList>
      </Info>
    </Content>
  );
};

const Content = styled.div`
  display: flex;
  justify-content: space-between;
  gap: 24px;
  margin-block: 44px;
  width: 100%;

  @media ${({ theme }) => theme.breakpoints.tablet} {
    gap: 16px;
    margin-block: 52px;
  }

  @media ${({ theme }) => theme.breakpoints.mobile} {
    flex-direction: column;
    gap: 24px;
    margin-block: 32px;
  }
`;

const ImageBox = styled.div`
  flex-shrink: 0;
  width: 373px;
  height: 418px;

  &[data-empty='true'] {
    border-radius: 32px;
  }

  @media ${({ theme }) => theme.breakpoints.tablet} {
    width: 283px;
    height: 316px;
  }

  @media ${({ theme }) => theme.breakpoints.mobile} {
    width: 252px;
    height: 283px;
  }
`;

const Image = styled(Img)`
  width: 100%;
  height: 100%;
`;

const Info = styled.div`
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  overflow: hidden;
`;

const NameTitle = styled(TitleH1)`
  font-size: 62px;
  line-height: 72px;
  height: 72px;

  @media ${({ theme }) => theme.breakpoints.desktop} {
    font-size: 72px;
    line-height: 84px;
    height: 84px;
  }

  &[data-empty='true'] {
    width: 70%;
  }
`;

const Description = styled.p`
  flex-basis: 70px;
  width: 100%;

  &[data-empty='true'] {
    border-radius: 24px;
  }
`;

const StatList = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 12px;
  width: 100%;

  & > * {
    min-height: 40px;
  }

  @media ${({ theme }) => theme.breakpoints.desktop} {
    gap: 20px 40px;

    & > * {
      min-height: 48px;
    }
  }
`;
