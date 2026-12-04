import AI013x0xDecoder from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/AI013x0xDecoder';
import BitArray from '../../../../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../../../../java/lang/StringBuilder';
import Class from '../../../../../../../java/lang/Class';
export default class AI01320xDecoder extends AI013x0xDecoder {
    public static class: Class<AI01320xDecoder>;
    public constructor(param0: BitArray);
    protected checkWeight(param0: number): number;
    protected addWeightCode(param0: StringBuilder, param1: number): void;
}
