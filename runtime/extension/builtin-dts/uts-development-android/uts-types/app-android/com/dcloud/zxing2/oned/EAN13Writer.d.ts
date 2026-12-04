import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
import UPCEANWriter from '../../../../com/dcloud/zxing2/oned/UPCEANWriter';
export default class EAN13Writer extends UPCEANWriter {
    public static class: Class<EAN13Writer>;
    public constructor();
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number): BitMatrix;
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number, param4: Map<any, any>): BitMatrix;
    public encode(param0: string): boolean[];
}
