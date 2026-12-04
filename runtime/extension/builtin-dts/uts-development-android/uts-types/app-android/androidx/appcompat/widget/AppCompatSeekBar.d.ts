import Context from '../../../android/content/Context';
import AppCompatSeekBarHelper from '../../../androidx/appcompat/widget/AppCompatSeekBarHelper';
import SeekBar from '../../../android/widget/SeekBar';
import AttributeSet from '../../../android/util/AttributeSet';
import Canvas from '../../../android/graphics/Canvas';
import Class from '../../../java/lang/Class';
export default class AppCompatSeekBar extends SeekBar {
    public static class: Class<AppCompatSeekBar>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    protected onDraw(param0: Canvas): void;
    protected drawableStateChanged(): void;
    public jumpDrawablesToCurrentState(): void;
}
