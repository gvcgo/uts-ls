import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import List from '../../../../../java/util/List';
import Class from '../../../../../java/lang/Class';
export default class PDF417DetectorResult {
    public static class: Class<PDF417DetectorResult>;
    public constructor(param0: BitMatrix, param1: List<any>);
    public getBits(): BitMatrix;
    public getPoints(): List<any>;
}
