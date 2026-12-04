import StaticLayout from '../../../../android/text/StaticLayout';
import CharSequence from '../../../../java/lang/CharSequence';
import TextPaint from '../../../../android/text/TextPaint';
import { Alignment } from '../../../../android/text/Layout/Alignment';
import Class from '../../../../java/lang/Class';
import Constructor from '../../../../java/lang/reflect/Constructor';
import TextDirectionHeuristic from '../../../../android/text/TextDirectionHeuristic';
export default class StaticLayoutProxy {
    public static class: Class<StaticLayoutProxy>;
    public constructor();
    public static create(param0: CharSequence, param1: TextPaint, param2: number, param3: Alignment, param4: number, param5: number, param6: boolean, param7: boolean): StaticLayout;
}
