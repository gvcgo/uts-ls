import MatchGroupCollection from '../../kotlin/text/MatchGroupCollection';
import List from '../../java/util/List';
import DefaultImpls from '../../kotlin/text/MatchResult/DefaultImpls';
import Destructured from '../../kotlin/text/MatchResult/Destructured';
import Class from '../../java/lang/Class';
import IntRange from '../../kotlin/ranges/IntRange';
export default interface MatchResult {
    static DefaultImpls: typeof DefaultImpls;
    getGroups(): MatchGroupCollection;
    getValue(): string;
    next(): MatchResult | undefined;
    getRange(): IntRange;
    getGroupValues(): List<any>;
    getDestructured(): Destructured;
}
