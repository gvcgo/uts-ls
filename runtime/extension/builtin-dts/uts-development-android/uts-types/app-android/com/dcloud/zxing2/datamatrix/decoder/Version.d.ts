import ECBlocks from '../../../../../com/dcloud/zxing2/datamatrix/decoder/Version/ECBlocks';
import Class from '../../../../../java/lang/Class';
export default class Version {
    public static class: Class<Version>;
    public toString(): string;
    public getECBlocks(): ECBlocks;
    public getVersionNumber(): number;
    public getSymbolSizeRows(): number;
    public getSymbolSizeColumns(): number;
    public getDataRegionSizeColumns(): number;
    public getDataRegionSizeRows(): number;
    public getTotalCodewords(): number;
    public static getVersionForDimensions(param0: number, param1: number): Version;
}
