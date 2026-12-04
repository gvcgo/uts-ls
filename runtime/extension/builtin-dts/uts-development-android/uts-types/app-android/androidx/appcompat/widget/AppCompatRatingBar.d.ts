import Context from '../../../android/content/Context';
import AttributeSet from '../../../android/util/AttributeSet';
import RatingBar from '../../../android/widget/RatingBar';
import Class from '../../../java/lang/Class';
import AppCompatProgressBarHelper from '../../../androidx/appcompat/widget/AppCompatProgressBarHelper';
export default class AppCompatRatingBar extends RatingBar {
    public static class: Class<AppCompatRatingBar>;
    public constructor(param0: Context);
    public constructor(param0: Context, param1: AttributeSet, param2: number);
    public constructor(param0: Context, param1: AttributeSet);
    protected onMeasure(param0: number, param1: number): void;
}
