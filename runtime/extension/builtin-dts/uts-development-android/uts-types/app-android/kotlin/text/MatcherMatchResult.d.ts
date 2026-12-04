import MatchGroupCollection from '../../kotlin/text/MatchGroupCollection';
import List from '../../java/util/List';
import Matcher from '../../java/util/regex/Matcher';
import MatchResult from '../../kotlin/text/MatchResult';
import CharSequence from '../../java/lang/CharSequence';
import Destructured from '../../kotlin/text/MatchResult/Destructured';
import MatchResult from '../../java/util/regex/MatchResult';
import Class from '../../java/lang/Class';
import IntRange from '../../kotlin/ranges/IntRange';
export default class MatcherMatchResult implements MatchResult {
    public static class: Class<MatcherMatchResult>;
    public constructor(param0: Matcher, param1: CharSequence);
    public getGroups(): MatchGroupCollection;
    public getDestructured(): Destructured;
    public getValue(): string;
    public next(): MatchResult | undefined;
    public getRange(): IntRange;
    public getGroupValues(): List<any>;
}
