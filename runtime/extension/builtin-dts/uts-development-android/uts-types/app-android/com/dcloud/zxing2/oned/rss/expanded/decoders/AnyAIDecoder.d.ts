import AbstractExpandedDecoder from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/AbstractExpandedDecoder';
import BitArray from '../../../../../../../com/dcloud/zxing2/common/BitArray';
import Class from '../../../../../../../java/lang/Class';
export default class AnyAIDecoder extends AbstractExpandedDecoder {
    public static class: Class<AnyAIDecoder>;
    public constructor(param0: BitArray);
    public parseInformation(): string;
}
