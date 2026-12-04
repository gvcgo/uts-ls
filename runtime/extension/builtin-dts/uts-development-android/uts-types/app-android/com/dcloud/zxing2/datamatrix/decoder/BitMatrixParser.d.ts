import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Version from '../../../../../com/dcloud/zxing2/datamatrix/decoder/Version';
import Class from '../../../../../java/lang/Class';
export default class BitMatrixParser {
    public static class: Class<BitMatrixParser>;
    public constructor(param0: BitMatrix);
    public extractDataRegion(param0: BitMatrix): BitMatrix;
    public readModule(param0: number, param1: number, param2: number, param3: number): boolean;
    public readCorner1(param0: number, param1: number): number;
    public readCorner2(param0: number, param1: number): number;
    public readCodewords(): number[];
    public readCorner3(param0: number, param1: number): number;
    public readUtah(param0: number, param1: number, param2: number, param3: number): number;
    public getVersion(): Version;
    public readCorner4(param0: number, param1: number): number;
}
