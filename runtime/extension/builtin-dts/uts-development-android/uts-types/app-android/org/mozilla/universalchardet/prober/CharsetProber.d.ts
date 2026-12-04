import Class from '../../../../java/lang/Class';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
import ByteBuffer from '../../../../java/nio/ByteBuffer';
export default class CharsetProber {
    public static class: Class<CharsetProber>;
    public static ASCII_LT: number;
    public static ASCII_A: number;
    public static ASCII_Z: number;
    public static ASCII_GT: number;
    public static ASCII_Z_CAPITAL: number;
    public static SHORTCUT_THRESHOLD: number;
    public static ASCII_A_CAPITAL: number;
    public static ASCII_SP: number;
    static ProbingState: typeof ProbingState;
    public constructor();
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public setActive(param0: boolean): void;
    public getConfidence(): number;
    public setOption(): void;
    public filterWithEnglishLetters(param0: number[], param1: number, param2: number): ByteBuffer;
    public getState(): ProbingState;
    public isActive(): boolean;
    public filterWithoutEnglishLetters(param0: number[], param1: number, param2: number): ByteBuffer;
    public getCharSetName(): string;
    public reset(): void;
}
