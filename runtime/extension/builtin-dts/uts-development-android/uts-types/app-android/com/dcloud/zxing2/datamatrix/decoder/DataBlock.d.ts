import Version from '../../../../../com/dcloud/zxing2/datamatrix/decoder/Version';
import Class from '../../../../../java/lang/Class';
export default class DataBlock {
    public static class: Class<DataBlock>;
    public getCodewords(): number[];
    public getNumDataCodewords(): number;
    public static getDataBlocks(param0: number[], param1: Version): DataBlock[];
}
