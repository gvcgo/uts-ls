import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import List from '../../../../../java/util/List';
import AlignmentPattern from '../../../../../com/dcloud/zxing2/qrcode/detector/AlignmentPattern';
import ResultPointCallback from '../../../../../com/dcloud/zxing2/ResultPointCallback';
import Class from '../../../../../java/lang/Class';
export default class AlignmentPatternFinder {
    public static class: Class<AlignmentPatternFinder>;
    public constructor(param0: BitMatrix, param1: number, param2: number, param3: number, param4: number, param5: number, param6: ResultPointCallback);
    public find(): AlignmentPattern;
}
