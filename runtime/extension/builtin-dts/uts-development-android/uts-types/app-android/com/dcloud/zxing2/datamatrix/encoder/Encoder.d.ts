import EncoderContext from '../../../../../com/dcloud/zxing2/datamatrix/encoder/EncoderContext';
import Class from '../../../../../java/lang/Class';
export default interface Encoder {
    encode(param0: EncoderContext): void;
    getEncodingMode(): number;
}
