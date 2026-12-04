import Builder from '../../android/text/StaticLayout/Builder';
import CharSequence from '../../java/lang/CharSequence';
import Layout from '../../android/text/Layout';
import TextPaint from '../../android/text/TextPaint';
import { Alignment } from '../../android/text/Layout/Alignment';
import Class from '../../java/lang/Class';
import Directions from '../../android/text/Layout/Directions';
import { TruncateAt } from '../../android/text/TextUtils/TruncateAt';
export default class StaticLayout extends Layout {
    public static class: Class<StaticLayout>;
    static Builder: typeof Builder;
    public constructor(param0: CharSequence, param1: number, param2: number, param3: TextPaint, param4: number, param5: Alignment, param6: number, param7: number, param8: boolean);
    public constructor(param0: CharSequence, param1: number, param2: number, param3: TextPaint, param4: number, param5: Alignment, param6: number, param7: number, param8: boolean, param9: TruncateAt, param10: number);
    public constructor(param0: CharSequence, param1: TextPaint, param2: number, param3: Alignment, param4: number, param5: number, param6: boolean);
    public getLineTop(param0: number): number;
    public getLineContainsTab(param0: number): boolean;
    public getLineDirections(param0: number): Directions;
    public getEllipsisStart(param0: number): number;
    public getTopPadding(): number;
    public getBottomPadding(): number;
    public getEllipsisCount(param0: number): number;
    public getLineCount(): number;
    public getLineStart(param0: number): number;
    public getParagraphDirection(param0: number): number;
    public getEllipsizedWidth(): number;
    public getLineForVertical(param0: number): number;
    public getLineDescent(param0: number): number;
}
