import * as React from 'react';
import { useGetPokemonsByShapeId } from 'src/apollo/queries/apollo-hooks';
import { BasePokemonData, StatsRange } from 'src/apollo/types';
import { TitleH1 } from 'src/components/ui';
import { ArrowCarousel } from 'src/components/ui/icons/ArrowCarousel';
import { useIntersectionObserver } from 'src/hooks';
import { dataValidation } from 'src/utils';
import styled from 'styled-components';

import { CurrentPokemonCard } from './CurrentPokemonCard';
import { ShapePokemonCard } from './ShapePokemonCard';

const POKEMON_LIMIT = 10;

type Props = {
  shape?: BasePokemonData;
  statsRange: StatsRange;
};

export const Shape = React.memo(({ shape, statsRange }: Props): JSX.Element => {
  const carouselRef = React.useRef<HTMLDivElement>(null);

  const { data, loading, fetchMore } = useGetPokemonsByShapeId({
    shapeId: shape?.id,
    limit: POKEMON_LIMIT,
    offset: 0,
  });

  const pokemons = data?.pokemon;

  const total = data?.pokemon_aggregate?.aggregate?.count ?? 0;
  const loaded = pokemons?.length ?? 0;
  const hasMore = loaded < total;

  const handleFetchMore = React.useCallback(() => {
    return fetchMore({ variables: { offset: loaded } });
  }, [fetchMore, loaded]);

  const { sentinelRef, isFetching } = useIntersectionObserver<HTMLDivElement>({
    fetchMoreFn: handleFetchMore,
    root: carouselRef.current,
    /* смещение вправо: догрузка начнётся до достижения конца карусели */
    rootMargin: '0px 200px 0px 0px',
    hasMore,
    loading,
  });

  const [selectedIdx, setSelectedIdx] = React.useState<number>(0);

  const currentPokemonId = pokemons?.at(selectedIdx)?.id;

  const scrollToActivePokemon = React.useCallback((): void => {
    const container = carouselRef.current;

    if (!container) return;

    // Ищем активный элемент ТОЛЬКО внутри текущего контейнера
    const activeElement = container.querySelector<HTMLElement>('[data-selected="true"]');

    if (!activeElement) return;

    const containerRect = container.getBoundingClientRect();
    const elementRect = activeElement.getBoundingClientRect();

    // Проверяем, выходит ли элемент за левую или правую границу контейнера
    const offsetLeft = elementRect.left - containerRect.left;
    const offsetRight = elementRect.right - containerRect.right;

    if (offsetLeft < 0) {
      // Элемент скрыт слева — докручиваем влево
      container.scrollBy({ left: offsetLeft, behavior: 'smooth' });
    } else if (offsetRight > 0) {
      // Элемент скрыт справа — докручиваем вправо
      container.scrollBy({ left: offsetRight, behavior: 'smooth' });
    }
  }, []);

  const handleClickPrev = React.useCallback((): void => {
    setSelectedIdx((prev) => Math.max(0, prev - 1));
    requestAnimationFrame(() => {
      scrollToActivePokemon();
    });
  }, [scrollToActivePokemon]);

  const handleClickNext = React.useCallback((): void => {
    if (loaded === 0) {
      return;
    }

    setSelectedIdx((prev) => Math.min(loaded - 1, prev + 1));

    requestAnimationFrame(() => {
      scrollToActivePokemon();
    });
  }, [loaded, scrollToActivePokemon]);

  const handleSelect = React.useCallback((idx: number) => setSelectedIdx(idx), []);

  return (
    <Content>
      <ShapeTitle data-empty={!shape} ellipsis capitalize>
        {shape?.name}
      </ShapeTitle>
      <Line />

      <CurrentPokemonCard id={currentPokemonId} statsRange={statsRange} />

      <CarouselBox>
        <ArrowBox
          data-disabled={currentPokemonId === undefined || currentPokemonId === pokemons?.at(0)?.id}
          onClick={handleClickPrev}>
          <Arrow />
        </ArrowBox>

        <Carousel ref={carouselRef}>
          {dataValidation(pokemons, POKEMON_LIMIT).map((pokemon, idx) => (
            <div key={pokemon?.id ?? `load-${idx}`}>
              <ShapePokemonCard
                idx={idx}
                pokemon={pokemon}
                isSelected={Boolean(currentPokemonId) && currentPokemonId === pokemon?.id}
                onSelect={handleSelect}
              />
            </div>
          ))}

          {isFetching &&
            dataValidation([], 3).map((_, idx) => (
              <div key={`fetch-${idx}`}>
                <ShapePokemonCard idx={idx} />
              </div>
            ))}

          <Sentinel ref={sentinelRef} />
        </Carousel>

        <ArrowBox
          data-right
          data-disabled={
            isFetching ||
            currentPokemonId === undefined ||
            currentPokemonId === pokemons?.at(-1)?.id
          }
          onClick={handleClickNext}>
          <Arrow />
        </ArrowBox>
      </CarouselBox>
    </Content>
  );
});

const Content = styled.div`
  padding-inline: 24px;

  @media ${({ theme }) => theme.breakpoints.desktop} {
    padding-inline: 158px;
  }
`;

const Line = styled.div`
  border-bottom: 1px solid ${({ theme }) => theme.dynamicTheme.color};
`;

const ShapeTitle = styled(TitleH1)`
  margin-bottom: 18px;

  @media ${({ theme }) => theme.breakpoints.mobile} {
    margin-bottom: 12px;
    font-size: 44px;
    line-height: 51px;
  }

  &[data-empty='true'] {
    width: 40%;
  }
`;

const CarouselBox = styled.div`
  display: flex;
  align-items: center;
  margin-inline: -16px;

  @media ${({ theme }) => theme.breakpoints.desktop} {
    margin-inline: 0;
  }
`;

const Carousel = styled.div`
  display: flex;
  width: 100%;
  padding-block: 12px;
  margin-inline: 16px;
  overflow-x: auto;

  ::-webkit-scrollbar {
    height: 3px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: ${({ theme }) => theme.dynamicTheme.color}80;
    border-radius: 999px;
  }

  @media ${({ theme }) => theme.breakpoints.desktop} {
    margin-inline: 24px;
  }
`;

const Arrow = styled(ArrowCarousel)`
  width: 20px;
  height: 32px;

  @media ${({ theme }) => theme.breakpoints.desktop} {
    width: 30px;
    height: 48px;
  }
`;

const ArrowBox = styled.div`
  display: flex;
  align-items: center;
  height: max-content;
  cursor: pointer;

  &[data-right='true'] {
    & > svg {
      transform: rotate(180deg);
    }
  }

  &[data-disabled='true'] {
    opacity: 0.5;
    cursor: not-allowed;
    pointer-events: none;
  }
`;

const Sentinel = styled.div`
  flex: none;
  width: 1px;
  align-self: stretch;
`;
