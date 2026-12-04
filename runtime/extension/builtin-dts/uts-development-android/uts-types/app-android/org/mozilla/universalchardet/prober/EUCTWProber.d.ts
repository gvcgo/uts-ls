import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import CodingStateMachine from '../../../../org/mozilla/universalchardet/prober/statemachine/CodingStateMachine';
import Class from '../../../../java/lang/Class';
import EUCTWDistributionAnalysis from '../../../../org/mozilla/universalchardet/prober/distributionanalysis/EUCTWDistributionAnalysis';
import SMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/SMModel';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
export default class EUCTWProber extends CharsetProber {
    public static class: Class<EUCTWProber>;
    public constructor();
    public getState(): ProbingState;
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
    public getConfidence(): number;
    public setOption(): void;
}
