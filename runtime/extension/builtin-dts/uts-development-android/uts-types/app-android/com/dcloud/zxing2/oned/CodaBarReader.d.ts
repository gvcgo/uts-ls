import OneDReader from '../../../../com/dcloud/zxing2/oned/OneDReader';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import Map from '../../../../java/util/Map';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
export default class CodaBarReader extends OneDReader {
    public static class: Class<CodaBarReader>;
    public static CHARACTER_ENCODINGS: number[];
    public static ALPHABET: string[];
    public constructor();
    public validatePattern(param0: number): void;
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
    public static arrayContains(param0: string[], param1: string): boolean;
}
