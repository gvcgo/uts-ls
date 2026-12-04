import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import Class from '../../../../java/lang/Class';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
export default class HebrewProber extends CharsetProber {
    public static class: Class<HebrewProber>;
    public static MIN_MODEL_DISTANCE: number;
    public static FINAL_PE: number;
    public static SPACE: number;
    public static NORMAL_PE: number;
    public static NORMAL_TSADI: number;
    public static FINAL_NUN: number;
    public static NORMAL_MEM: number;
    public static FINAL_MEM: number;
    public static NORMAL_KAF: number;
    public static FINAL_TSADI: number;
    public static NORMAL_NUN: number;
    public static FINAL_KAF: number;
    public static MIN_FINAL_CHAR_DISTANCE: number;
    public constructor();
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getConfidence(): number;
    public setOption(): void;
    public getState(): ProbingState;
    public setModalProbers(param0: CharsetProber, param1: CharsetProber): void;
    public getCharSetName(): string;
    public reset(): void;
    protected static isNonFinal(param0: number): boolean;
    protected static isFinal(param0: number): boolean;
}
