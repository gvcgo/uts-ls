import BitMatrix from '../../../com/dcloud/zxing2/common/BitMatrix';
import BitArray from '../../../com/dcloud/zxing2/common/BitArray';
import Binarizer from '../../../com/dcloud/zxing2/Binarizer';
import Class from '../../../java/lang/Class';
export default class BinaryBitmap {
    public static class: Class<BinaryBitmap>;
    public constructor(param0: Binarizer);
    public toString(): string;
    public getWidth(): number;
    public getBlackRow(param0: number, param1: BitArray): BitArray;
    public isRotateSupported(): boolean;
    public rotateCounterClockwise45(): BinaryBitmap;
    public getBlackMatrix(): BitMatrix;
    public isCropSupported(): boolean;
    public rotateCounterClockwise(): BinaryBitmap;
    public crop(param0: number, param1: number, param2: number, param3: number): BinaryBitmap;
    public getHeight(): number;
}
