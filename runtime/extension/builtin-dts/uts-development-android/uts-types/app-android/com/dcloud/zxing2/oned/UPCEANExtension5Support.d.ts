import CharSequence from '../../../../java/lang/CharSequence';
import Map from '../../../../java/util/Map';
import BitArray from '../../../../com/dcloud/zxing2/common/BitArray';
import Result from '../../../../com/dcloud/zxing2/Result';
import StringBuilder from '../../../../java/lang/StringBuilder';
import Class from '../../../../java/lang/Class';
export default class UPCEANExtension5Support {
    public static class: Class<UPCEANExtension5Support>;
    public constructor();
    public decodeRow(param0: number, param1: BitArray, param2: number[]): Result;
    public decodeMiddle(param0: BitArray, param1: number[], param2: StringBuilder): number;
}
