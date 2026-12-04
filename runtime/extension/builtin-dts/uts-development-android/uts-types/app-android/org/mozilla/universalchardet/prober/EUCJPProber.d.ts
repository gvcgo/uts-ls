import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import CodingStateMachine from '../../../../org/mozilla/universalchardet/prober/statemachine/CodingStateMachine';
import EUCJPContextAnalysis from '../../../../org/mozilla/universalchardet/prober/contextanalysis/EUCJPContextAnalysis';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
import EUCJPDistributionAnalysis from '../../../../org/mozilla/universalchardet/prober/distributionanalysis/EUCJPDistributionAnalysis';
import Class from '../../../../java/lang/Class';
import SMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/SMModel';
export default class EUCJPProber extends CharsetProber {
    public static class: Class<EUCJPProber>;
    public constructor();
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getConfidence(): number;
    public setOption(): void;
    public getState(): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
}
