import ISO2022CNSMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/ISO2022CNSMModel';
import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import ISO2022JPSMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/ISO2022JPSMModel';
import CodingStateMachine from '../../../../org/mozilla/universalchardet/prober/statemachine/CodingStateMachine';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
import ISO2022KRSMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/ISO2022KRSMModel';
import HZSMModel from '../../../../org/mozilla/universalchardet/prober/statemachine/HZSMModel';
import Class from '../../../../java/lang/Class';
export default class EscCharsetProber extends CharsetProber {
    public static class: Class<EscCharsetProber>;
    public constructor();
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getConfidence(): number;
    public setOption(): void;
    public getState(): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
}
