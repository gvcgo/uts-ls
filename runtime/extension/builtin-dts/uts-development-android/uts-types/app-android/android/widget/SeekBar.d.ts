import Context from '../../android/content/Context';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import AbsSeekBar from '../../android/widget/AbsSeekBar';
import OnSeekBarChangeListener from '../../android/widget/SeekBar/OnSeekBarChangeListener';
import Class from '../../java/lang/Class';
export default class SeekBar extends AbsSeekBar {
    public static class: Class<SeekBar>;
    static OnSeekBarChangeListener: typeof OnSeekBarChangeListener;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public setOnSeekBarChangeListener(param0: OnSeekBarChangeListener): void;
    public getAccessibilityClassName(): CharSequence;
}
