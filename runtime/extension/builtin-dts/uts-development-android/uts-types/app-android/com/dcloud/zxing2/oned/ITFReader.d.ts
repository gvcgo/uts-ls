import OneDReader from '../../../../com/dcloud/zxing2/oned/OneDReader';
import Map from '../../../../java/util/Map';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
export default class ITFReader extends OneDReader {
    public static class: Class<ITFReader>;
    public static PATTERNS: number[][];
    public constructor();
    public decodeStart(param0: BitArray): number[];
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
    public decodeEnd(param0: BitArray): number[];
}
