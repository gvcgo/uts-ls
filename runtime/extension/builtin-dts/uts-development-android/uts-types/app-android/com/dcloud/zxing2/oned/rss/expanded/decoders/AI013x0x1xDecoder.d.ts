import AI01weightDecoder from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/AI01weightDecoder';
import BitArray from '../../../../../../../com/dcloud/zxing2/common/BitArray';
import StringBuilder from '../../../../../../../java/lang/StringBuilder';
import Class from '../../../../../../../java/lang/Class';
export default class AI013x0x1xDecoder extends AI01weightDecoder {
    public static class: Class<AI013x0x1xDecoder>;
    public constructor(param0: BitArray, param1: string, param2: string);
    protected checkWeight(param0: number): number;
    protected addWeightCode(param0: StringBuilder, param1: number): void;
    public parseInformation(): string;
}
