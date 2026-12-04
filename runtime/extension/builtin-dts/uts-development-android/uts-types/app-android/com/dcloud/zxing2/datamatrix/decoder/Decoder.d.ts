import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import DecoderResult from '../../../../../com/dcloud/zxing2/common/DecoderResult';
import Class from '../../../../../java/lang/Class';
import ReedSolomonDecoder from '../../../../../com/dcloud/zxing2/common/reedsolomon/ReedSolomonDecoder';
export default class Decoder {
    public static class: Class<Decoder>;
    public constructor();
    public decode(param0: boolean[][]): DecoderResult;
    public decode(param0: BitMatrix): DecoderResult;
}
