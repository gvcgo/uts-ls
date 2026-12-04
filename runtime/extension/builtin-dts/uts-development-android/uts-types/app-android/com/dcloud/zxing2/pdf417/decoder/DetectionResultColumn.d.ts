import Class from '../../../../../java/lang/Class';
import Codeword from '../../../../../com/dcloud/zxing2/pdf417/decoder/Codeword';
import BoundingBox from '../../../../../com/dcloud/zxing2/pdf417/decoder/BoundingBox';
export default class DetectionResultColumn {
    public static class: Class<DetectionResultColumn>;
    public constructor(param0: BoundingBox);
    public toString(): string;
    public getCodewordNearby(param0: number): Codeword;
    public setCodeword(param0: number, param1: Codeword): void;
    public imageRowToCodewordIndex(param0: number): number;
    public getCodewords(): Codeword[];
    public getBoundingBox(): BoundingBox;
    public getCodeword(param0: number): Codeword;
}
