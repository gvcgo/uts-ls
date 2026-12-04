import OneDReader from '../../../../com/dcloud/zxing2/oned/OneDReader';
import CharSequence from '../../../../java/lang/CharSequence';
import Map from '../../../../java/util/Map';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
export default class Code93Reader extends OneDReader {
    public static class: Class<Code93Reader>;
    public static CHARACTER_ENCODINGS: number[];
    public static ALPHABET_STRING: string;
    public constructor();
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
}
