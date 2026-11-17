import { ColorNameType } from 'src/theme';
import styled from 'styled-components';

type Props = {
  title: string;
  isEmptyData: boolean;
  baseStat?: number;
  maxStat?: number;
  chargeColor?: ColorNameType;
};

export const StatBar = ({
  title,
  isEmptyData,
  baseStat,
  maxStat,
  chargeColor = 'yellow',
}: Props): JSX.Element => {
  return (
    <>
      <StatBarText data-empty={isEmptyData}>{title}</StatBarText>
      <StatBarText data-empty={isEmptyData}>
        <strong>{!isEmptyData && `${baseStat},00`}</strong>
      </StatBarText>
      <ChargeBox data-empty={isEmptyData}>
        {!isEmptyData && (
          <Charge
            width={baseStat && maxStat ? (baseStat / maxStat) * 100 : 0}
            bgcolor={chargeColor}
          />
        )}
      </ChargeBox>
    </>
  );
};

const StatBarText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.black};

  font-size: 16px;
  line-height: 20px;
  height: 20px;
  border-radius: 10px;

  @media ${({ theme }) => theme.breakpoints.tablet} {
    font-size: 14px;
    line-height: 16px;
    height: 16px;
  }

  @media ${({ theme }) => theme.breakpoints.mobile} {
  }

  &[data-empty='true'] {
    width: 40%;
  }
`;

const ChargeBox = styled.div`
  background-color: ${({ theme }) => theme.colors.gray1};
  border-radius: 8px;

  height: 5px;
  margin-top: 3px;

  @media ${({ theme }) => theme.breakpoints.mobile} {
    height: 8px;
    margin-top: 12px;
  }
`;

const Charge = styled.div<{ width: number; bgcolor: ColorNameType }>`
  width: ${({ width }) => width}%;
  background: ${({ theme, bgcolor }) => theme.gradients.vertical[bgcolor]};
  height: 100%;
  border-radius: 8px;
`;
