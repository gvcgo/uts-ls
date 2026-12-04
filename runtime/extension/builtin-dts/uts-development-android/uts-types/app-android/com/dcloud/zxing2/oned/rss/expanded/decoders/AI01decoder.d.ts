import AbstractExpandedDecoder from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/AbstractExpandedDecoder';
import BitArray from '../../../../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../../../../java/lang/StringBuilder';
import Class from '../../../../../../../java/lang/Class';
export default class AI01decoder extends AbstractExpandedDecoder {
    public static class: Class<AI01decoder>;
    protected static GTIN_SIZE: number;
    public constructor(param0: BitArray);
    protected encodeCompressedGtinWithoutAI(param0: StringBuilder, param1: number, param2: number): void;
    protected encodeCompressedGtin(param0: StringBuilder, param1: number): void;
}
