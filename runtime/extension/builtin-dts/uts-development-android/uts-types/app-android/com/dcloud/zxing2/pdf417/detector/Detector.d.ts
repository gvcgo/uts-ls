import BinaryBitmap from '../../../../../com/dcloud/zxing2/BinaryBitmap';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import PDF417DetectorResult from '../../../../../com/dcloud/zxing2/pdf417/detector/PDF417DetectorResult';
import List from '../../../../../java/util/List';
import Map from '../../../../../java/util/Map';
import Class from '../../../../../java/lang/Class';
export default class Detector {
    public static class: Class<Detector>;
    public static detect(param0: BinaryBitmap, param1: Map<any, any>, param2: boolean): PDF417DetectorResult;
}
