import Context from '../../../android/content/Context';
import Rect from '../../../android/graphics/Rect';
import Drawable from '../../../android/graphics/drawable/Drawable';
import AttributeSet from '../../../android/util/AttributeSet';
import PagerTitleStrip from '../../../androidx/viewpager/widget/PagerTitleStrip';
import MotionEvent from '../../../android/view/MotionEvent';
import Canvas from '../../../android/graphics/Canvas';
import Paint from '../../../android/graphics/Paint';
import Class from '../../../java/lang/Class';
export default class PagerTabStrip extends PagerTitleStrip {
    public static class: Class<PagerTabStrip>;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    protected onDraw(param0: Canvas): void;
    public setTabIndicatorColor(param0: number): void;
    public setPadding(param0: number, param1: number, param2: number, param3: number): void;
    public getDrawFullUnderline(): boolean;
    public setDrawFullUnderline(param0: boolean): void;
    public setTextSpacing(param0: number): void;
    public setBackgroundColor(param0: number): void;
    public updateTextPositions(param0: number, param1: number, param2: boolean): void;
    public onTouchEvent(param0: MotionEvent): boolean;
    public getMinHeight(): number;
    public setBackgroundDrawable(param0: Drawable): void;
    public setTabIndicatorColorResource(param0: number): void;
    public getTabIndicatorColor(): number;
    public setBackgroundResource(param0: number): void;
}
