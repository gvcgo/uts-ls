import Version from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version';
import Class from '../../../../../java/lang/Class';
import { ErrorCorrectionLevel } from '../../../../../com/dcloud/zxing2/qrcode/decoder/ErrorCorrectionLevel';
export default class DataBlock {
    public static class: Class<DataBlock>;
    public getCodewords(): number[];
    public getNumDataCodewords(): number;
    public static getDataBlocks(param0: number[], param1: Version, param2: ErrorCorrectionLevel): DataBlock[];
}
