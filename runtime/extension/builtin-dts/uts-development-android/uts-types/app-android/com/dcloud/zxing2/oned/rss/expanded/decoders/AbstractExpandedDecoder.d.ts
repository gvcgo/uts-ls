import BitArray from '../../../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../../../java/lang/Class';
import GeneralAppIdDecoder from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/GeneralAppIdDecoder';
export default class AbstractExpandedDecoder {
    public static class: Class<AbstractExpandedDecoder>;
    public constructor(param0: BitArray);
    protected getGeneralDecoder(): GeneralAppIdDecoder;
    protected getInformation(): BitArray;
    public parseInformation(): string;
    public static createDecoder(param0: BitArray): AbstractExpandedDecoder;
}
