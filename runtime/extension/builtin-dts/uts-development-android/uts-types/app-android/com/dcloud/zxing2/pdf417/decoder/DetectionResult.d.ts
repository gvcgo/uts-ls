import BarcodeMetadata from '../../../../../com/dcloud/zxing2/pdf417/decoder/BarcodeMetadata';
import DetectionResultColumn from '../../../../../com/dcloud/zxing2/pdf417/decoder/DetectionResultColumn';
import Class from '../../../../../java/lang/Class';
import Codeword from '../../../../../com/dcloud/zxing2/pdf417/decoder/Codeword';
import BoundingBox from '../../../../../com/dcloud/zxing2/pdf417/decoder/BoundingBox';
export default class DetectionResult {
    public static class: Class<DetectionResult>;
    public constructor(param0: BarcodeMetadata, param1: BoundingBox);
    public getBarcodeRowCount(): number;
    public toString(): string;
    public getDetectionResultColumn(param0: number): DetectionResultColumn;
    public getBarcodeECLevel(): number;
    public getBarcodeColumnCount(): number;
    public getBoundingBox(): BoundingBox;
    public setDetectionResultColumn(param0: number, param1: DetectionResultColumn): void;
    public setBoundingBox(param0: BoundingBox): void;
    public getDetectionResultColumns(): DetectionResultColumn[];
}
