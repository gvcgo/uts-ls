import OneDReader from '../../../../com/dcloud/zxing2/oned/OneDReader';
import Map from '../../../../java/util/Map';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
export default class Code128Reader extends OneDReader {
    public static class: Class<Code128Reader>;
    public static CODE_PATTERNS: number[][];
    public constructor();
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
}
