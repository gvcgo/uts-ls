import MatchGroupCollection from '../../kotlin/text/MatchGroupCollection';
import Class from '../../java/lang/Class';
import MatchGroup from '../../kotlin/text/MatchGroup';
export default interface MatchNamedGroupCollection extends MatchGroupCollection {
    get(param0: string): MatchGroup | undefined;
}
