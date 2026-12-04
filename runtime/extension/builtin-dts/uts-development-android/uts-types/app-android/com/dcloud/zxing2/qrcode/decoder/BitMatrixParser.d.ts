import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import Version from '../../../../../com/dcloud/zxing2/qrcode/decoder/Version';
import Class from '../../../../../java/lang/Class';
import FormatInformation from '../../../../../com/dcloud/zxing2/qrcode/decoder/FormatInformation';
export default class BitMatrixParser {
    public static class: Class<BitMatrixParser>;
    public constructor(param0: BitMatrix);
    public readCodewords(): number[];
    public remask(): void;
    public readVersion(): Version;
    public readFormatInformation(): FormatInformation;
    public setMirror(param0: boolean): void;
    public mirror(): void;
}
