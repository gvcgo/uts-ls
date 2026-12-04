import EncoderContext from '../../../../../com/dcloud/zxing2/datamatrix/encoder/EncoderContext';
import Encoder from '../../../../../com/dcloud/zxing2/datamatrix/encoder/Encoder';
import Class from '../../../../../java/lang/Class';
export default class Base256Encoder implements Encoder {
    public static class: Class<Base256Encoder>;
    public constructor();
    public encode(param0: EncoderContext): void;
    public getEncodingMode(): number;
}
