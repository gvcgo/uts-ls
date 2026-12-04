import AI01decoder from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/AI01decoder';
import BitArray from '../../../../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../../../../java/lang/StringBuilder';
import Class from '../../../../../../../java/lang/Class';
export default class AI01weightDecoder extends AI01decoder {
    public static class: Class<AI01weightDecoder>;
    public constructor(param0: BitArray);
    protected checkWeight(param0: number): number;
    protected encodeCompressedWeight(param0: StringBuilder, param1: number, param2: number): void;
    protected addWeightCode(param0: StringBuilder, param1: number): void;
}
