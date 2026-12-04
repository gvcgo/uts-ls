import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import AztecCode from '../../../../../com/dcloud/zxing2/aztec/encoder/AztecCode';
import GenericGF from '../../../../../com/dcloud/zxing2/common/reedsolomon/GenericGF';
import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../java/lang/Class';
export default class Encoder {
    public static class: Class<Encoder>;
    public static DEFAULT_EC_PERCENT: number;
    public static DEFAULT_AZTEC_LAYERS: number;
    public static stuffBits(param0: BitArray, param1: number): BitArray;
    public static encode(param0: number[]): AztecCode;
    public static generateModeMessage(param0: boolean, param1: number, param2: number): BitArray;
    public static encode(param0: number[], param1: number, param2: number): AztecCode;
}
