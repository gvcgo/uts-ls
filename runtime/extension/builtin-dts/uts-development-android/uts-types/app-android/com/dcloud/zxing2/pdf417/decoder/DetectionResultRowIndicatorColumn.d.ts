import BarcodeMetadata from '../../../../../com/dcloud/zxing2/pdf417/decoder/BarcodeMetadata';
import DetectionResultColumn from '../../../../../com/dcloud/zxing2/pdf417/decoder/DetectionResultColumn';
import Class from '../../../../../java/lang/Class';
import Codeword from '../../../../../com/dcloud/zxing2/pdf417/decoder/Codeword';
import BoundingBox from '../../../../../com/dcloud/zxing2/pdf417/decoder/BoundingBox';
export default class DetectionResultRowIndicatorColumn extends DetectionResultColumn {
    public static class: Class<DetectionResultRowIndicatorColumn>;
    public constructor(param0: BoundingBox, param1: boolean);
    public toString(): string;
    public getBarcodeMetadata(): BarcodeMetadata;
    public adjustCompleteIndicatorColumnRowNumbers(param0: BarcodeMetadata): number;
    public setRowNumbers(): void;
    public adjustIncompleteIndicatorColumnRowNumbers(param0: BarcodeMetadata): number;
    public isLeft(): boolean;
    public getRowHeights(): number[];
}
