import Class from '../../../../../java/lang/Class';
import ResultPoint from '../../../../../com/dcloud/zxing2/ResultPoint';
export default class QRCodeDecoderMetaData {
    public static class: Class<QRCodeDecoderMetaData>;
    public constructor(param0: boolean);
    public isMirrored(): boolean;
    public applyMirroredCorrection(param0: ResultPoint[]): void;
}
