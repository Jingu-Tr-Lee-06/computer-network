'use client';

import React from 'react';
import { ChapterItem } from '@/data/curriculum';
import GenericPlaceholder from './GenericPlaceholder';
import Ch01TopologySim from './part1/Ch01TopologySim';
import Ch02EncapsulationSim from './part1/Ch02EncapsulationSim';
import Ch03FourierSim from './part2/Ch03FourierSim';
import Ch04LineCodingSim from './part2/Ch04LineCodingSim';
import Ch05ModulationSim from './part2/Ch05ModulationSim';
import Ch06MultiplexingSim from './part2/Ch06MultiplexingSim';
import Ch07MediaSim from './part2/Ch07MediaSim';
import Ch08SwitchingSim from './part2/Ch08SwitchingSim';
import Ch09AddressingSim from './part3/Ch09AddressingSim';
import Ch10ErrorControlSim from './part3/Ch10ErrorControlSim';
import Ch11ArqSim from './part3/Ch11ArqSim';
import Ch12MacSim from './part3/Ch12MacSim';
import Ch13EthernetSim from './part3/Ch13EthernetSim';
import Ch14BluetoothSim from './part3/Ch14BluetoothSim';
import Ch15WifiSim from './part3/Ch15WifiSim';
import Ch16CellularSatSim from './part3/Ch16CellularSatSim';
import Ch17SwitchStpSim from './part3/Ch17SwitchStpSim';
import Ch18Ipv4CidrSim from './part4/Ch18Ipv4CidrSim';
import Ch19ArpNatSim from './part4/Ch19ArpNatSim';
import Ch20RoutingSim from './part4/Ch20RoutingSim';
import Ch21MulticastSim from './part4/Ch21MulticastSim';
import Ch22Ipv6Sim from './part4/Ch22Ipv6Sim';
import Ch23UdpChecksumSim from './part5/Ch23UdpChecksumSim';
import Ch24TcpFsmSim from './part5/Ch24TcpFsmSim';
import Ch24TcpCongestionSim from './part5/Ch24TcpCongestionSim';
import Ch25SocketSim from './part6/Ch25SocketSim';
import Ch26DnsSim from './part6/Ch26DnsSim';
import Ch27HttpSim from './part6/Ch27HttpSim';
import Ch28MultimediaSim from './part6/Ch28MultimediaSim';
import Ch29P2pChordSim from './part6/Ch29P2pChordSim';
import Ch30QosBucketSim from './part7/Ch30QosBucketSim';
import Ch31CryptoSim from './part7/Ch31CryptoSim';
import Ch32InternetSecSim from './part7/Ch32InternetSecSim';

interface SimulationRegistryProps {
  chapter: ChapterItem;
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
  isPlaying: boolean;
  setIsPlaying: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function SimulationRegistry({
  chapter,
  step,
  setStep,
  isPlaying,
  setIsPlaying,
}: SimulationRegistryProps) {
  switch (chapter.id) {
    case 'ch1':
      return <Ch01TopologySim step={step} isPlaying={isPlaying} />;
    case 'ch2':
      return <Ch02EncapsulationSim step={step} setStep={setStep} isPlaying={isPlaying} />;
    case 'ch3':
      return <Ch03FourierSim step={step} isPlaying={isPlaying} />;
    case 'ch4':
      return <Ch04LineCodingSim />;
    case 'ch5':
      return <Ch05ModulationSim />;
    case 'ch6':
      return <Ch06MultiplexingSim />;
    case 'ch7':
      return <Ch07MediaSim />;
    case 'ch8':
      return <Ch08SwitchingSim />;
    case 'ch9':
      return (
        <Ch09AddressingSim
          step={step}
          setStep={setStep}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
        />
      );
    case 'ch10':
      return <Ch10ErrorControlSim />;
    case 'ch11':
      return <Ch11ArqSim />;
    case 'ch12':
      return <Ch12MacSim />;
    case 'ch13':
      return <Ch13EthernetSim />;
    case 'ch14':
      return <Ch14BluetoothSim step={step} setStep={setStep} isPlaying={isPlaying} />;
    case 'ch15':
      return <Ch15WifiSim />;
    case 'ch16':
      return <Ch16CellularSatSim />;
    case 'ch17':
      return <Ch17SwitchStpSim />;
    case 'ch18':
      return <Ch18Ipv4CidrSim />;
    case 'ch19':
      return <Ch19ArpNatSim />;
    case 'ch20':
      return <Ch20RoutingSim step={step} setStep={setStep} isPlaying={isPlaying} />;
    case 'ch21':
      return <Ch21MulticastSim />;
    case 'ch22':
      return <Ch22Ipv6Sim />;
    case 'ch23':
      return <Ch23UdpChecksumSim />;
    case 'ch24_fsm':
      return <Ch24TcpFsmSim step={step} setStep={setStep} isPlaying={isPlaying} />;
    case 'ch24_cc':
      return <Ch24TcpCongestionSim isPlaying={isPlaying} />;
    case 'ch25':
      return <Ch25SocketSim />;
    case 'ch26_dns':
      return <Ch26DnsSim step={step} setStep={setStep} isPlaying={isPlaying} />;
    case 'ch26_http':
      return <Ch27HttpSim />;
    case 'ch28':
      return <Ch28MultimediaSim />;
    case 'ch29':
      return <Ch29P2pChordSim />;
    case 'ch30':
      return <Ch30QosBucketSim step={step} isPlaying={isPlaying} />;
    case 'ch31':
      return <Ch31CryptoSim />;
    case 'ch32':
      return <Ch32InternetSecSim />;
    default:
      return <GenericPlaceholder chapter={chapter} />;
  }
}