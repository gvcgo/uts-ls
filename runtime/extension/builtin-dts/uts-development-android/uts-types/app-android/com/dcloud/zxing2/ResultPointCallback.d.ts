import Class from '../../../java/lang/Class';
import ResultPoint from '../../../com/dcloud/zxing2/ResultPoint';
export default interface ResultPointCallback {
    foundPossibleResultPoint(param0: ResultPoint): void;
}
