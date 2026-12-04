import Locale from '../../../java/util/Locale';
import BidiFormatter from '../../../android/text/BidiFormatter';
import Class from '../../../java/lang/Class';
import TextDirectionHeuristic from '../../../android/text/TextDirectionHeuristic';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public constructor(param0: boolean);
    public constructor(param0: Locale);
    public setTextDirectionHeuristic(param0: TextDirectionHeuristic): Builder;
    public build(): BidiFormatter;
    public stereoReset(param0: boolean): Builder;
}
