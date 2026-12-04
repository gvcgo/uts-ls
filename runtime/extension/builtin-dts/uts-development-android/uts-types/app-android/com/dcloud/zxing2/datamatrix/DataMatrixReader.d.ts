import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import Map from '../../../../java/util/Map';
import BinaryBitmap from '../../../../com/dcloud/zxing2/BinaryBitmap';
import Result from '../../../../com/dcloud/zxing2/Result';
import Class from '../../../../java/lang/Class';
import ResultPoint from '../../../../com/dcloud/zxing2/ResultPoint';
import Reader from '../../../../com/dcloud/zxing2/Reader';
import Decoder from '../../../../com/dcloud/zxing2/datamatrix/decoder/Decoder';
export default class DataMatrixReader implements Reader {
    public static class: Class<DataMatrixReader>;
    public constructor();
    public decode(param0: BinaryBitmap, param1: Map<any, any>): Result;
    public reset(): void;
    public decode(param0: BinaryBitmap): Result;
}
