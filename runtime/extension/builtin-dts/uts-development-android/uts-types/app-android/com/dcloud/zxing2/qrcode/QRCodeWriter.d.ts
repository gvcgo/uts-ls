import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import Writer from '../../../../com/dcloud/zxing2/Writer';
import Map from '../../../../java/util/Map';
import QRCode from '../../../../com/dcloud/zxing2/qrcode/encoder/QRCode';
import Class from '../../../../java/lang/Class';
export default class QRCodeWriter implements Writer {
    public static class: Class<QRCodeWriter>;
    public constructor();
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number): BitMatrix;
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number, param4: Map<any, any>): BitMatrix;
}
