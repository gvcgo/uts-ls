import DecoderResult from '../../../../../com/dcloud/zxing2/common/DecoderResult';
import DetectionResult from '../../../../../com/dcloud/zxing2/pdf417/decoder/DetectionResult';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
import ErrorCorrection from '../../../../../com/dcloud/zxing2/pdf417/decoder/ec/ErrorCorrection';
import BoundingBox from '../../../../../com/dcloud/zxing2/pdf417/decoder/BoundingBox';
import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import BarcodeMetadata from '../../../../../com/dcloud/zxing2/pdf417/decoder/BarcodeMetadata';
import DetectionResultRowIndicatorColumn from '../../../../../com/dcloud/zxing2/pdf417/decoder/DetectionResultRowIndicatorColumn';
import Class from '../../../../../java/lang/Class';
import Codeword from '../../../../../com/dcloud/zxing2/pdf417/decoder/Codeword';
export default class PDF417ScanningDecoder {
    public static class: Class<PDF417ScanningDecoder>;
    public static toString(param0: BarcodeValue[][]): string;
    public static decode(param0: BitMatrix, param1: ResultPoint, param2: ResultPoint, param3: ResultPoint, param4: ResultPoint, param5: number, param6: number): DecoderResult;
}
