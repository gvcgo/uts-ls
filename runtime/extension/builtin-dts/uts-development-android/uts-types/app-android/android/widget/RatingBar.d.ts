import Context from '../../android/content/Context';
import OnRatingBarChangeListener from '../../android/widget/RatingBar/OnRatingBarChangeListener';
import AttributeSet from '../../android/util/AttributeSet';
import CharSequence from '../../java/lang/CharSequence';
import AbsSeekBar from '../../android/widget/AbsSeekBar';
import Class from '../../java/lang/Class';
export default class RatingBar extends AbsSeekBar {
    public static class: Class<RatingBar>;
    static OnRatingBarChangeListener: typeof OnRatingBarChangeListener;
    public constructor(param0: Context, param1: AttributeSet);
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet, param2: number, param3: number);
    public getRating(): number;
    protected onMeasure(param0: number, param1: number): void;
    public setIsIndicator(param0: boolean): void;
    public getNumStars(): number;
    public getStepSize(): number;
    public setNumStars(param0: number): void;
    public isIndicator(): boolean;
    public setRating(param0: number): void;
    public setMax(param0: number): void;
    public setOnRatingBarChangeListener(param0: OnRatingBarChangeListener): void;
    public getOnRatingBarChangeListener(): OnRatingBarChangeListener;
    public setStepSize(param0: number): void;
    public getAccessibilityClassName(): CharSequence;
}
