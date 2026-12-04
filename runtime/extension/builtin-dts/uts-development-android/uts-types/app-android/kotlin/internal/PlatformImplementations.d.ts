import Throwable from '../../java/lang/Throwable';
import List from '../../java/util/List';
import MatchResult from '../../java/util/regex/MatchResult';
import Class from '../../java/lang/Class';
import Random from '../../kotlin/random/Random';
import MatchGroup from '../../kotlin/text/MatchGroup';
export default class PlatformImplementations {
    public static class: Class<PlatformImplementations>;
    public constructor();
    public getMatchResultNamedGroup(param0: MatchResult, param1: string): MatchGroup | undefined;
    public defaultPlatformRandom(): Random;
    public getSuppressed(param0: Throwable): List<any>;
    public addSuppressed(param0: Throwable, param1: Throwable): void;
}
