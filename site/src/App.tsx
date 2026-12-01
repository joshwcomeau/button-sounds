import * as React from 'react';
import styled, { keyframes } from 'styled-components';
import ButtonSounds from 'button-sounds';
import { highlightAll } from 'microlighter';
import 'microlighter/themes/tokyo-night.css';
import unmuteAudio from 'unmute-ios-audio';

import { SALE, SALE_ENDS } from '@/constants';
import useInterval from '@/hooks/use-interval';
import useLocalStorageState from '@/hooks/use-local-storage-state';

import BGMProvider from '@/components/BGMProvider/BGMProvider';
import SoundSettingsProvider from '@/components/SoundSettingsProvider';
import CRTEffect from '@/components/CRTEffect/CRTEffect';
import Screw from '@/components/Screw/Screw';
import PatternDither from '@/components/BackgroundPatterns/PatternDither';
import RainbowBorder, {
  RAINBOW_STRIPE_COLORS,
  generateRainbowGradient,
} from '@/components/SaleBanner/RainbowBorder';
import BevelEdge from '@/components/BevelEdge/BevelEdge';

import { SOUNDS_PATH } from './constants';

function App() {
  return (
    <BGMProvider>
      <SoundSettingsProvider>
        <Wrapper>
          <BorderOuter>
            <TLScrew />
            <TRScrew />
            <BLScrew />
            <BRScrew />
            <BorderInner>
              <BorderInnerDither patternId="d" />
              <MainOuter>
                <BevelEdge
                  borderWidth={2}
                  side="top"
                  color="var(--color-gray-50)"
                  radius={28}
                />
                <BevelEdge
                  borderWidth={2}
                  side="bottom"
                  color="var(--color-gray-300)"
                  radius={14}
                />
                <MainInner>
                  <BevelEdge
                    borderWidth={2}
                    side="top"
                    color="var(--color-gray-500)"
                    radius={20}
                  />
                  <BevelEdge
                    borderWidth={2}
                    side="bottom"
                    color="var(--color-gray-100)"
                    radius={8}
                  />
                  <Content>
                    {/* <RainbowBorder /> */}
                    <Title>
                      <PreTitle>Creating beveled corners with</PreTitle>
                      <Big>corner-shape</Big>
                    </Title>
                  </Content>
                </MainInner>
              </MainOuter>
            </BorderInner>
          </BorderOuter>

          <DecorativeBaseWrapper>
            <DecorativeBase />
          </DecorativeBaseWrapper>

          <CRTEffect strength={0.7} />
        </Wrapper>
      </SoundSettingsProvider>
    </BGMProvider>
  );
}

const Wrapper = styled.div`
  width: calc(1280px - 6px);
  height: calc(675px - 6px);
  margin: auto;
  position: fixed;
  inset: 0;
  outline: 2px solid var(--color-gray-600);
  outline-offset: 4px;
  border-radius: 6px;
  corner-shape: bevel;
`;

const BorderOuter = styled.div`
  position: absolute;
  inset: 0;
  background: var(--color-gray-500);
  border-radius: 6px;
  corner-shape: bevel;
`;

const BorderInner = styled.div`
  position: absolute;
  inset: 6px;
  bottom: 82px;
  background: var(--color-background);
  border-radius: 32px 32px 16px 16px;
  corner-shape: bevel;

  &::before,
  &::after {
    content: '';
    position: absolute;
    z-index: 2;
    inset: 0;
    border-radius: inherit;
    corner-shape: inherit;
  }

  &::before {
    border-top: 1px solid black;
  }

  &::after {
    border-bottom: 1px solid white;
  }
`;

const BorderInnerDither = styled(PatternDither)`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  corner-shape: inherit;
  opacity: 0.15;
`;

const MainOuter = styled.div`
  position: absolute;
  inset: 16px;
  border-radius: 28px 28px 14px 14px;
  corner-shape: bevel;
  background: var(--color-background);
  border: 2px solid var(--color-gray-100);
`;

const MainInner = styled.div`
  position: absolute;
  inset: 8px;
  border-radius: 20px 20px 8px 8px;
  corner-shape: inherit;
  background: var(--color-background);
  border: 2px solid var(--color-gray-100);
`;

const Content = styled.div`
  position: absolute;
  inset: 0;
  border-radius: inherit;
  corner-shape: inherit;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    inset: 8px;
    top: 32px;
    background: white;
    border-radius: 50px 50px 0 0;
    corner-shape: bevel;
    height: 50px;
    filter: blur(20px);
    opacity: 0.2;
  }
`;

const Title = styled.h1`
  position: absolute;
  inset: 0;
  top: 72px;
  margin-inline: auto;
  width: fit-content;
  height: fit-content;
  text-align: center;
  color: white;
  line-height: 1.15;
`;

const PreTitle = styled.span`
  font-size: 38px;
  font-weight: 400;
`;

const Big = styled.span`
  display: block;
  font-size: 120px;

  font-weight: 700;
  font-family: var(--font-family-mono);
`;

const StyledScrew = styled(Screw)`
  --inset: 5px;
  position: absolute;

  @supports not (corner-shape: bevel) {
    display: none;
  }
`;
const TLScrew = styled(StyledScrew)`
  top: var(--inset);
  left: var(--inset);
`;
const TRScrew = styled(StyledScrew)`
  top: var(--inset);
  right: var(--inset);
`;
const BLScrew = styled(StyledScrew)`
  bottom: var(--inset);
  left: var(--inset);
`;
const BRScrew = styled(StyledScrew)`
  bottom: var(--inset);
  right: var(--inset);
`;

const DecorativeBaseWrapper = styled.div`
  --padding: 3px;
  --angled-inset: 32px;
  position: absolute;
  left: 6px;
  right: 6px;
  bottom: 6px;
  background: var(--color-background);
  padding: var(--padding);
  border-radius: 0 0 var(--angled-inset) var(--angled-inset);
  corner-shape: bevel;
  border-top: 3px double var(--color-gray-600);
`;
const DecorativeBase = styled.div`
  --trimmed-inset: calc(var(--angled-inset) - var(--padding) / 2);
  height: 4rem;
  background: ${generateRainbowGradient({
    colors: RAINBOW_STRIPE_COLORS,
    stripeWidth: 4,
    gapWidth: 2,
  })};
  border-radius: 0 0 var(--trimmed-inset) var(--trimmed-inset);
  corner-shape: bevel;
`;

export default App;
