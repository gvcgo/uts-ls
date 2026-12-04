import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../java/lang/Class';
export default class Token {
    public static class: Class<Token>;
    public static EMPTY: Token;
    public constructor(param0: Token);
    public appendTo(param0: BitArray, param1: number[]): void;
    public add(param0: number, param1: number): Token;
    public addBinaryShift(param0: number, param1: number): Token;
    public getPrevious(): Token;
}
