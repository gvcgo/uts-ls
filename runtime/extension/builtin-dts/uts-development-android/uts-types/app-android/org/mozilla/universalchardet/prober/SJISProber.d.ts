import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import CodingStateMachine from '../../../../org/mozilla/universalchardet/prober/statemachine/CodingStateMachine';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
import SJISContextAnalysis from '../../../../org/mozilla/universalchardet/prober/contextanalysis/SJISContextAnalysis';
import Class from '../../../../java/lang/Class';
import SMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/SMModel';
import SJISDistributionAnalysis from '../../../../org/mozilla/universalchardet/prober/distributionanalysis/SJISDistributionAnalysis';
export default class SJISProber extends CharsetProber {
    public static class: Class<SJISProber>;
    public constructor();
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getConfidence(): number;
    public setOption(): void;
    public getState(): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
}
