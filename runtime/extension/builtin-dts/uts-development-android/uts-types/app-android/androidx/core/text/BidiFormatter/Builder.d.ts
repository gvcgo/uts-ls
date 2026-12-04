import TextDirectionHeuristicCompat from '../../../../androidx/core/text/TextDirectionHeuristicCompat';
import BidiFormatter from '../../../../androidx/core/text/BidiFormatter';
import Locale from '../../../../java/util/Locale';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor();
    public constructor(param0: boolean);
    public constructor(param0: Locale);
    public setTextDirectionHeuristic(param0: TextDirectionHeuristicCompat): Builder;
    public stereoReset(param0: boolean): Builder;
    public build(): BidiFormatter;
}
