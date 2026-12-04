import JDK7PlatformImplementations from '../../../kotlin/internal/jdk7/JDK7PlatformImplementations';
import MatchResult from '../../../java/util/regex/MatchResult';
import Class from '../../../java/lang/Class';
import Random from '../../../kotlin/random/Random';
import MatchGroup from '../../../kotlin/text/MatchGroup';
export default class JDK8PlatformImplementations extends JDK7PlatformImplementations {
    public static class: Class<JDK8PlatformImplementations>;
    public constructor();
    public getMatchResultNamedGroup(param0: MatchResult, param1: string): MatchGroup | undefined;
    public defaultPlatformRandom(): Random;
}
