import Collection from '../../../../../java/util/Collection';
import FinderPattern from '../../../../../com/dcloud/zxing2/oned/rss/FinderPattern';
import BitArray from '../../../../../com/dcloud/zxing2/common/BitArray';
import AbstractRSSReader from '../../../../../com/dcloud/zxing2/oned/rss/AbstractRSSReader';
import DataCharacter from '../../../../../com/dcloud/zxing2/oned/rss/DataCharacter';
import List from '../../../../../java/util/List';
import Map from '../../../../../java/util/Map';
import Pair from '../../../../../com/dcloud/zxing2/oned/rss/Pair';
import Result from '../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../java/lang/Class';
export default class RSS14Reader extends AbstractRSSReader {
    public static class: Class<RSS14Reader>;
    public constructor();
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
    public reset(): void;
}
