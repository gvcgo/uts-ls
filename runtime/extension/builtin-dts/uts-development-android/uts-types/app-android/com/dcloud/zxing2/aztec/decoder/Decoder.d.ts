import BitMatrix from '../../../../../com/dcloud/zxing2/common/BitMatrix';
import DecoderResult from '../../../../../com/dcloud/zxing2/common/DecoderResult';
import { Table } from '../../../../../com/dcloud/zxing2/aztec/decoder/Decoder/Table';
import Class from '../../../../../java/lang/Class';
import AztecDetectorResult from '../../../../../com/dcloud/zxing2/aztec/AztecDetectorResult';
export default class Decoder {
    public static class: Class<Decoder>;
    public constructor();
    public extractBits(param0: BitMatrix): boolean[];
    public decode(param0: AztecDetectorResult): DecoderResult;
    public static highLevelDecode(param0: boolean[]): string;
}
