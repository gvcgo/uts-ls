import OneDReader from '../../../../com/dcloud/zxing2/oned/OneDReader';
import CharSequence from '../../../../java/lang/CharSequence';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import Map from '../../../../java/util/Map';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
export default class Code39Reader extends OneDReader {
    public static class: Class<Code39Reader>;
    public static ASTERISK_ENCODING: number;
    public static CHARACTER_ENCODINGS: number[];
    public static ALPHABET_STRING: string;
    public constructor();
    public constructor(param0: boolean);
    public constructor(param0: boolean, param1: boolean);
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
}
