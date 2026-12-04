import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default interface OnWXScrollListener {
    static IDLE: number;
    static SETTLING: number;
    static DRAGGING: number;
    onScrollStateChanged(param0: View, param1: number, param2: number, param3: number): void;
    onScrolled(param0: View, param1: number, param2: number): void;
}
