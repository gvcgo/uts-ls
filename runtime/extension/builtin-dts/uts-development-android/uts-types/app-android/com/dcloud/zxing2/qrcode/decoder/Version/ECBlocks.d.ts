import Class from '../../../../../../java/lang/Class';
import ECB from '../../../../../../com/dcloud/zxing2/qrcode/decoder/Version/ECB';
export default class ECBlocks {
    public static class: Class<ECBlocks>;
    public constructor(param0: number, param1: ECB[]);
    public getTotalECCodewords(): number;
    public getNumBlocks(): number;
    public getECCodewordsPerBlock(): number;
    public getECBlocks(): ECB[];
}
