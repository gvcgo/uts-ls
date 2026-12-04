import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import PDF417 from '../../../../com/dcloud/zxing2/pdf417/encoder/PDF417';
import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import Writer from '../../../../com/dcloud/zxing2/Writer';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class PDF417Writer implements Writer {
    public static class: Class<PDF417Writer>;
    public static DEFAULT_ERROR_CORRECTION_LEVEL: number;
    public static WHITE_SPACE: number;
    public constructor();
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number): BitMatrix;
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number, param4: Map<any, any>): BitMatrix;
}
