import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import AztecCode from '../../../../com/dcloud/zxing2/aztec/encoder/AztecCode';
import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import Writer from '../../../../com/dcloud/zxing2/Writer';
import Charset from '../../../../java/nio/charset/Charset';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class AztecWriter implements Writer {
    public static class: Class<AztecWriter>;
    public constructor();
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number): BitMatrix;
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number, param4: Map<any, any>): BitMatrix;
}
