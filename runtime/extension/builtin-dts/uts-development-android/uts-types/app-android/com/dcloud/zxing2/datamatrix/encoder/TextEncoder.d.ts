import StringBuilder from '../../../../../java/lang/StringBuilder';
import Class from '../../../../../java/lang/Class';
import C40Encoder from '../../../../../com/dcloud/zxing2/datamatrix/encoder/C40Encoder';
export default class TextEncoder extends C40Encoder {
    public static class: Class<TextEncoder>;
    public constructor();
    public encodeChar(param0: string, param1: StringBuilder): number;
    public getEncodingMode(): number;
}
