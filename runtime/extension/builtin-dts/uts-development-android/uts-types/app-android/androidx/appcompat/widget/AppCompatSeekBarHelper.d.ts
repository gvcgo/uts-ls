import ColorStateList from '../../../android/content/res/ColorStateList';
import SeekBar from '../../../android/widget/SeekBar';
import AttributeSet from '../../../android/util/AttributeSet';
import { Mode } from '../../../android/graphics/PorterDuff/Mode';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
import Drawable from '../../../android/graphics/drawable/Drawable';
import AppCompatProgressBarHelper from '../../../androidx/appcompat/widget/AppCompatProgressBarHelper';
export default class AppCompatSeekBarHelper extends AppCompatProgressBarHelper {
    public static class: Class<AppCompatSeekBarHelper>;
    public constructor(param0: SeekBar);
    public jumpDrawablesToCurrentState(): void;
    public getTickMarkTintList(): ColorStateList;
    public getTickMark(): Drawable;
    public drawTickMarks(param0: Canvas): void;
    public setTickMarkTintMode(param0: Mode): void;
    public getTickMarkTintMode(): Mode;
    public setTickMark(param0: Drawable): void;
    public drawableStateChanged(): void;
    public setTickMarkTintList(param0: ColorStateList): void;
    public loadFromAttributes(param0: AttributeSet, param1: number): void;
}
