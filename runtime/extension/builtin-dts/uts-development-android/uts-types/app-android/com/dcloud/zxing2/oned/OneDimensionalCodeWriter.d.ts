import BitMatrix from '../../../../com/dcloud/zxing2/common/BitMatrix';
import { BarcodeFormat } from '../../../../com/dcloud/zxing2/BarcodeFormat';
import Writer from '../../../../com/dcloud/zxing2/Writer';
import Map from '../../../../java/util/Map';
import Class from '../../../../java/lang/Class';
export default class OneDimensionalCodeWriter implements Writer {
    public static class: Class<OneDimensionalCodeWriter>;
    public constructor();
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number): BitMatrix;
    public getDefaultMargin(): number;
    public encode(param0: string, param1: BarcodeFormat, param2: number, param3: number, param4: Map<any, any>): BitMatrix;
    public encode(param0: string): boolean[];
    protected static appendPattern(param0: boolean[], param1: number, param2: number[], param3: boolean): number;
}
