import Class from '../../../../../../../java/lang/Class';
import DecodedInformation from '../../../../../../../com/dcloud/zxing2/oned/rss/expanded/decoders/DecodedInformation';
export default class BlockParsedResult {
    public static class: Class<BlockParsedResult>;
    public constructor(param0: boolean);
    public constructor(param0: DecodedInformation, param1: boolean);
    public getDecodedInformation(): DecodedInformation;
    public isFinished(): boolean;
}
