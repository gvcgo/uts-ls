import ColorFilter from '../../../android/graphics/ColorFilter';
import Outline from '../../../android/graphics/Outline';
import ActionBarContainer from '../../../androidx/appcompat/widget/ActionBarContainer';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
export default class ActionBarBackgroundDrawable extends Drawable {
    public static class: Class<ActionBarBackgroundDrawable>;
    public mContainer: ActionBarContainer;
    public constructor(param0: ActionBarContainer);
    public getOpacity(): number;
    public setColorFilter(param0: ColorFilter): void;
    public setColorFilter(param0: number, param1: Mode): void;
    public draw(param0: Canvas): void;
    public setAlpha(param0: number): void;
    public getOutline(param0: Outline): void;
}
