import RatingBar from '../../../android/widget/RatingBar';
import Class from '../../../java/lang/Class';
export default interface OnRatingBarChangeListener {
    onRatingChanged(param0: RatingBar, param1: number, param2: boolean): void;
}
