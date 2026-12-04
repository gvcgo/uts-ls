import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import DecoderResult from '../../../../../com/dcloud/zxing2/common/DecoderResult';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import ReedSolomonDecoder from '../../../../../com/dcloud/zxing2/common/reedsolomon/ReedSolomonDecoder';
export default class Decoder {
    public static class: Class<Decoder>;
    public constructor();
    public decode(param0: BitMatrix, param1: Map<any, any>): DecoderResult;
    public decode(param0: BitMatrix): DecoderResult;
}
