import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import CodingStateMachine from '../../../../org/mozilla/universalchardet/prober/statemachine/CodingStateMachine';
import Class from '../../../../java/lang/Class';
import SMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/SMModel';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
import EUCKRDistributionAnalysis from '../../../../org/mozilla/universalchardet/prober/distributionanalysis/EUCKRDistributionAnalysis';
export default class EUCKRProber extends CharsetProber {
    public static class: Class<EUCKRProber>;
    public constructor();
    public getState(): ProbingState;
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
    public getConfidence(): number;
    public setOption(): void;
}
