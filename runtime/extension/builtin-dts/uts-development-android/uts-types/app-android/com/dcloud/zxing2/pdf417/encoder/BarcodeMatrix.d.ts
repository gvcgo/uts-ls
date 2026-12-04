import BarcodeRow from '../../../../../com/dcloud/zxing2/pdf417/encoder/BarcodeRow';
import Class from '../../../../../java/lang/Class';
export default class BarcodeMatrix {
    public static class: Class<BarcodeMatrix>;
    public constructor(param0: number, param1: number);
    public set(param0: number, param1: number, param2: number): void;
    public getScaledMatrix(param0: number, param1: number): number[][];
    public getCurrentRow(): BarcodeRow;
    public getMatrix(): number[][];
    public startRow(): void;
}
