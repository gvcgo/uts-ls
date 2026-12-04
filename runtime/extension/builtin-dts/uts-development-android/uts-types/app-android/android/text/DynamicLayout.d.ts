import CharSequence from '../../java/lang/CharSequence';
import Layout from '../../android/text/Layout';
import TextPaint from '../../android/text/TextPaint';
import { Alignment } from '../../android/text/Layout/Alignment';
import Builder from '../../android/text/DynamicLayout/Builder';
import Class from '../../java/lang/Class';
import { TruncateAt } from '../../android/text/TextUtils/TruncateAt';
import Directions from '../../android/text/Layout/Directions';
export default class DynamicLayout extends Layout {
    public static class: Class<DynamicLayout>;
    static Builder: typeof Builder;
    public constructor(param0: CharSequence, param1: CharSequence, param2: TextPaint, param3: number, param4: Alignment, param5: number, param6: number, param7: boolean, param8: TruncateAt, param9: number);
    public constructor(param0: CharSequence, param1: CharSequence, param2: TextPaint, param3: number, param4: Alignment, param5: number, param6: number, param7: boolean);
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
    public getLineDescent(param0: number): number;
}
