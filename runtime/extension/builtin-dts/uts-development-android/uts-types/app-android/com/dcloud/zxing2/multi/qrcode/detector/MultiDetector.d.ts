import BitMatrix from '../../../../../../com/dcloud/zxing2/common/BitMatrix';
import DetectorResult from '../../../../../../com/dcloud/zxing2/common/DetectorResult';
import Map from '../../../../../../java/util/Map';
import Class from '../../../../../../java/lang/Class';
import Detector from '../../../../../../com/dcloud/zxing2/qrcode/detector/Detector';
export default class MultiDetector extends Detector {
    public static class: Class<MultiDetector>;
    public constructor(param0: BitMatrix);
    public detectMulti(param0: Map<any, any>): DetectorResult[];
}
