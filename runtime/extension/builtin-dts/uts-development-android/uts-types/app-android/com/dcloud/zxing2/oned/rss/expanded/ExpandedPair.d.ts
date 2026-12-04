import FinderPattern from '../../../../../../com/dcloud/zxing2/oned/rss/FinderPattern';
import Object from '../../../../../../java/lang/Object';
import Class from '../../../../../../java/lang/Class';
import DataCharacter from '../../../../../../com/dcloud/zxing2/oned/rss/DataCharacter';
export default class ExpandedPair {
    public static class: Class<ExpandedPair>;
    public constructor(param0: DataCharacter, param1: DataCharacter, param2: FinderPattern, param3: boolean);
    public mayBeLast(): boolean;
    public toString(): string;
    public equals(param0: Object): boolean;
    public getRightChar(): DataCharacter;
    public getFinderPattern(): FinderPattern;
    public getLeftChar(): DataCharacter;
    public mustBeLast(): boolean;
    public hashCode(): number;
}
