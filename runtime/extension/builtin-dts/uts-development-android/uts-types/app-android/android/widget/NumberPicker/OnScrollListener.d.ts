import Class from '../../../java/lang/Class';
import NumberPicker from '../../../android/widget/NumberPicker';
export default interface OnScrollListener {
    static SCROLL_STATE_TOUCH_SCROLL: number;
    static SCROLL_STATE_IDLE: number;
    static SCROLL_STATE_FLING: number;
    onScrollStateChange(param0: NumberPicker, param1: number): void;
}
