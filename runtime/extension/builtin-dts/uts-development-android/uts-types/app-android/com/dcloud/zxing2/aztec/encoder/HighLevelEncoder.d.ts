import Collection from '../../../../../java/util/Collection';
import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../java/lang/Class';
import Iterable from '../../../../../java/lang/Iterable';
import State from '../../../../../com/dcloud/zxing2/aztec/encoder/State';
export default class HighLevelEncoder {
    public static class: Class<HighLevelEncoder>;
    public static MODE_UPPER: number;
    public static MODE_NAMES: string[];
    public static SHIFT_TABLE: number[][];
    public static MODE_DIGIT: number;
    public static MODE_MIXED: number;
    public static MODE_PUNCT: number;
    public static MODE_LOWER: number;
    public static LATCH_TABLE: number[][];
    public constructor(param0: number[]);
    public encode(): BitArray;
}
