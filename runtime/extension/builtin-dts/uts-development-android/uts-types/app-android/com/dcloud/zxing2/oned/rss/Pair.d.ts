import FinderPattern from '../../../../../com/dcloud/zxing2/oned/rss/FinderPattern';
import Class from '../../../../../java/lang/Class';
import DataCharacter from '../../../../../com/dcloud/zxing2/oned/rss/DataCharacter';
export default class Pair extends DataCharacter {
    public static class: Class<Pair>;
    public constructor(param0: number, param1: number, param2: FinderPattern);
    public incrementCount(): void;
    public getCount(): number;
    public getFinderPattern(): FinderPattern;
}
