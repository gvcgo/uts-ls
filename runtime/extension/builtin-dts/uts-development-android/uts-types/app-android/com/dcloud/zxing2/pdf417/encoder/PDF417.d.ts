import BarcodeRow from '../../../../../com/dcloud/zxing2/pdf417/encoder/BarcodeRow';
import CharSequence from '../../../../../java/lang/CharSequence';
import { Compaction } from '../../../../../com/dcloud/zxing2/pdf417/encoder/Compaction';
import Charset from '../../../../../java/nio/charset/Charset';
import BarcodeMatrix from '../../../../../com/dcloud/zxing2/pdf417/encoder/BarcodeMatrix';
import Class from '../../../../../java/lang/Class';
export default class PDF417 {
    public static class: Class<PDF417>;
    public constructor(param0: boolean);
    public constructor();
    public setEncoding(param0: Charset): void;
    public setCompact(param0: boolean): void;
    public generateBarcodeLogic(param0: string, param1: number): void;
    public getBarcodeMatrix(): BarcodeMatrix;
    public setDimensions(param0: number, param1: number, param2: number, param3: number): void;
    public setCompaction(param0: Compaction): void;
}
