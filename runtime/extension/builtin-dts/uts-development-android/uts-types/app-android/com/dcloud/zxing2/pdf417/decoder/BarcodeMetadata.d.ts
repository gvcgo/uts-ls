import Class from '../../../../../java/lang/Class';
export default class BarcodeMetadata {
    public static class: Class<BarcodeMetadata>;
    public constructor(param0: number, param1: number, param2: number, param3: number);
    public getRowCountUpperPart(): number;
    public getColumnCount(): number;
    public getRowCount(): number;
    public getErrorCorrectionLevel(): number;
    public getRowCountLowerPart(): number;
}
