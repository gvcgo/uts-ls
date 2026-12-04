import { BarcodeFormat } from '../../../com/dcloud/zxing2/BarcodeFormat';
import ResultPoint from '../../../com/dcloud/zxing2/ResultPoint';
import { ResultMetadataType } from '../../../com/dcloud/zxing2/ResultMetadataType';
import Map from '../../../java/util/Map';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default class Result {
    public static class: Class<Result>;
    public textCharset: string;
    public constructor(param0: string, param1: number[], param2: ResultPoint[], param3: BarcodeFormat, param4: number);
    public constructor(param0: string, param1: number[], param2: ResultPoint[], param3: BarcodeFormat);
    public getResultMetadata(): Map<any, any>;
    public toString(): string;
    public getText(): string;
    public putMetadata(param0: ResultMetadataType, param1: Object): void;
    public addResultPoints(param0: ResultPoint[]): void;
    public getTimestamp(): number;
    public putAllMetadata(param0: Map<any, any>): void;
    public getBarcodeFormat(): BarcodeFormat;
    public getRawBytes(): number[];
    public getResultPoints(): ResultPoint[];
}
