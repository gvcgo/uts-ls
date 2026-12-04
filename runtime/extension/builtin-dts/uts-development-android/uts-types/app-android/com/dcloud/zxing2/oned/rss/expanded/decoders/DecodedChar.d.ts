import DecodedObject from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/DecodedObject';
import Class from '../../../../../../../java/lang/Class';
export default class DecodedChar extends DecodedObject {
    public static class: Class<DecodedChar>;
    public static FNC1: string;
    public constructor(param0: number, param1: string);
    public getValue(): string;
    public isFNC1(): boolean;
}
