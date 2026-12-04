import EncoderContext from '../../../../../com/dcloud/zxing2/datamatrix/encoder/EncoderContext';
import CharSequence from '../../../../../java/lang/CharSequence';
import Encoder from '../../../../../com/dcloud/zxing2/datamatrix/encoder/Encoder';
import StringBuilder from '../../../../../java/lang/StringBuilder';
import Class from '../../../../../java/lang/Class';
export default class C40Encoder implements Encoder {
    public static class: Class<C40Encoder>;
    public constructor();
    public encode(param0: EncoderContext): void;
    public encodeChar(param0: string, param1: StringBuilder): number;
    public getEncodingMode(): number;
    public handleEOD(param0: EncoderContext, param1: StringBuilder): void;
    public static writeNextTriplet(param0: EncoderContext, param1: StringBuilder): void;
}
