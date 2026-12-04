import BitMatrix from '../../../com/dcloud/zxing2/common/BitMatrix';
import { BarcodeFormat } from '../../../com/dcloud/zxing2/BarcodeFormat';
import Map from '../../../java/util/Map';
import Class from '../../../java/lang/Class';
export default interface Writer {
    encode(param0: string, param1: BarcodeFormat, param2: number, param3: number): BitMatrix;
    encode(param0: string, param1: BarcodeFormat, param2: number, param3: number, param4: Map<any, any>): BitMatrix;
}
