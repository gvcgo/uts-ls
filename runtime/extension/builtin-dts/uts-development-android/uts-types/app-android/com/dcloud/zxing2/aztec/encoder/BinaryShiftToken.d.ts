import Token from '../../../../../com/dcloud/zxing2/aztec/encoder/Token';
import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../java/lang/Class';
export default class BinaryShiftToken extends Token {
    public static class: Class<BinaryShiftToken>;
    public constructor(param0: Token, param1: number, param2: number);
    public toString(): string;
    public appendTo(param0: BitArray, param1: number[]): void;
}
