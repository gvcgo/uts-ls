import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import Class from '../../../../java/lang/Class';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
export default class Latin1Prober extends CharsetProber {
    public static class: Class<Latin1Prober>;
    public static UDF: number;
    public static ASV: number;
    public static CLASS_NUM: number;
    public static ASO: number;
    public static ASS: number;
    public static ACO: number;
    public static OTH: number;
    public static ACV: number;
    public static ASC: number;
    public static FREQ_CAT_NUM: number;
    public constructor();
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getConfidence(): number;
    public setOption(): void;
    public getState(): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
}
