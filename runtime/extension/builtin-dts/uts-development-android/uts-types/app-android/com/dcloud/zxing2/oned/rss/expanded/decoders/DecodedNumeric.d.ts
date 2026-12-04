import DecodedObject from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/DecodedObject';
import Class from '../../../../../../../java/lang/Class';
export default class DecodedNumeric extends DecodedObject {
    public static class: Class<DecodedNumeric>;
    public static FNC1: number;
    public constructor(param0: number, param1: number, param2: number);
    public getValue(): number;
    public isAnyFNC1(): boolean;
    public getSecondDigit(): number;
    public isSecondDigitFNC1(): boolean;
    public getFirstDigit(): number;
    public isFirstDigitFNC1(): boolean;
}
