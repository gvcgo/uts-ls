import FinderPattern from '../../../../../../com/dcloud/zxing2/oned/rss/FinderPattern';
import BitArray from '../../../../../../com/dcloud/zxing2/common/BitArray';
import AbstractRSSReader from '../../../../../../com/dcloud/zxing2/oned/rss/AbstractRSSReader';
import ExpandedPair from '../../../../../../com/dcloud/zxing2/oned/rss/expanded/ExpandedPair';
import Iterable from '../../../../../../java/lang/Iterable';
import DataCharacter from '../../../../../../com/dcloud/zxing2/oned/rss/DataCharacter';
import List from '../../../../../../java/util/List';
import Map from '../../../../../../java/util/Map';
import Result from '../../../../../../com/dcloud/zxing2/Result';
import Class from '../../../../../../java/lang/Class';
export default class RSSExpandedReader extends AbstractRSSReader {
    public static class: Class<RSSExpandedReader>;
    public constructor();
    public decodeDataCharacter(param0: BitArray, param1: FinderPattern, param2: boolean, param3: boolean): DataCharacter;
    public decodeRow(param0: number, param1: BitArray, param2: Map<any, any>): Result;
    public retrieveNextPair(param0: BitArray, param1: List<any>, param2: number): ExpandedPair;
    public getRows(): List<any>;
    public decodeRow2pairs(param0: number, param1: BitArray): List<any>;
    public reset(): void;
    public static constructResult(param0: List<any>): Result;
}
