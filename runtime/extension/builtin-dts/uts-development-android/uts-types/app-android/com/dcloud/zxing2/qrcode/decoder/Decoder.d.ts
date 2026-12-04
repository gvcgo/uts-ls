import DecoderResult from '../../../../../com/dcloud/zxing2/common/DecoderResult';
import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
import ReedSolomonDecoder from '../../../../../com/dcloud/zxing2/common/reedsolomon/ReedSolomonDecoder';
import BitMatrixParser from '../../../../../com/dcloud/zxing2/qrcode/decoder/BitMatrixParser';
export default class Decoder {
    public static class: Class<Decoder>;
    public constructor();
    public decode(param0: boolean[][]): DecoderResult;
    public decode(param0: BitMatrix, param1: Map<any, any>): DecoderResult;
    public decode(param0: boolean[][], param1: Map<any, any>): DecoderResult;
    public decode(param0: BitMatrix): DecoderResult;
}
