import SequenceModel from '../../../../org/mozilla/universalchardet/prober/sequence/SequenceModel';
import CharsetProber from '../../../../org/mozilla/universalchardet/prober/CharsetProber';
import Class from '../../../../java/lang/Class';
import { ProbingState } from '../../../../org/mozilla/universalchardet/prober/CharsetProber/ProbingState';
export default class SingleByteCharsetProber extends CharsetProber {
    public static class: Class<SingleByteCharsetProber>;
    public static NEGATIVE_SHORTCUT_THRESHOLD: number;
    public static SB_ENOUGH_REL_THRESHOLD: number;
    public static SYMBOL_CAT_ORDER: number;
    public static NUMBER_OF_SEQ_CAT: number;
    public static NEGATIVE_CAT: number;
    public static SAMPLE_SIZE: number;
    public static POSITIVE_CAT: number;
    public static POSITIVE_SHORTCUT_THRESHOLD: number;
    public constructor(param0: SequenceModel);
    public constructor(param0: SequenceModel, param1: boolean, param2: CharsetProber);
    public handleData(param0: number[], param1: number, param2: number): ProbingState;
    public getConfidence(): number;
    public keepEnglishLetters(): boolean;
    public setOption(): void;
    public getState(): ProbingState;
    public getCharSetName(): string;
    public reset(): void;
}
