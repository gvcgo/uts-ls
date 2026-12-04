import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import DetectorResult from '../../../../com/dcloud/zxing2/common/DetectorResult';
import Class from '../../../../java/lang/Class';
import ResultPoint from '../../../../com/dcloud/zxing2/ResultPoint';
export default class AztecDetectorResult extends DetectorResult {
    public static class: Class<AztecDetectorResult>;
    public constructor(param0: BitMatrix, param1: ResultPoint[], param2: boolean, param3: number, param4: number);
    public getNbLayers(): number;
    public getNbDatablocks(): number;
    public isCompact(): boolean;
}
