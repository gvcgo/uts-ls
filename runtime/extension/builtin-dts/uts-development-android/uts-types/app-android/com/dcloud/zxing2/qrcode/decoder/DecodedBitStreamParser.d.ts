import DecoderResult from '../../../../../com/dcloud/zxing2/common/DecoderResult';
import Collection from '../../../../../java/util/Collection';
import { ErrorCorrectionLevel } from '../../../../../com/dcloud/zxing2/qrcode/decoder/ErrorCorrectionLevel';
import { CharacterSetECI } from '../../../../../com/dcloud/zxing2/common/CharacterSetECI';
import Version from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version';
import Map from '../../../../../java/util/Map';
import StringBuilder from '../../../../../java/lang/StringBuilder';
import Class from '../../../../../java/lang/Class';
import BitSource from '../../../../../com/dcloud/zxing2/common/BitSource';
export default class DecodedBitStreamParser {
    public static class: Class<DecodedBitStreamParser>;
    public static decode(param0: number[], param1: Version, param2: ErrorCorrectionLevel, param3: Map<any, any>): DecoderResult;
}
