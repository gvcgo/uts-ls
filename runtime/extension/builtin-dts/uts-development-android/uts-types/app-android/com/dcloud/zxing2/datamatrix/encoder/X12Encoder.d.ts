import EncoderContext from '../../../../../com/dcloud/zxing2/datamatrix/encoder/EncoderContext';
import StringBuilder from '../../../../../java/lang/StringBuilder';
import Class from '../../../../../java/lang/Class';
import C40Encoder from '../../../../../com/dcloud/zxing2/datamatrix/encoder/C40Encoder';
export default class X12Encoder extends C40Encoder {
    public static class: Class<X12Encoder>;
    public constructor();
    public encode(param0: EncoderContext): void;
    public encodeChar(param0: string, param1: StringBuilder): number;
    public getEncodingMode(): number;
    public handleEOD(param0: EncoderContext, param1: StringBuilder): void;
}
