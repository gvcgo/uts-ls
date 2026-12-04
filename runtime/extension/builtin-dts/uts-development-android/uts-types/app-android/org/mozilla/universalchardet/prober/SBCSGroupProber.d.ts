import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import List from '../../../../java/util/List';
import Class from '../../../../java/lang/Class';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
export default class SBCSGroupProber extends CharsetProber {
    public static class: Class<SBCSGroupProber>;
    public constructor();
    public getState(): ProbingState;
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
    public getConfidence(): number;
    public setOption(): void;
}
