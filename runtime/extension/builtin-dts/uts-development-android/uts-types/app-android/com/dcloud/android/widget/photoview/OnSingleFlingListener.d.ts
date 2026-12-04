import MotionEvent from '../../../../../android/view/MotionEvent';
import Class from '../../../../../java/lang/Class';
export default interface OnSingleFlingListener {
    onFling(param0: MotionEvent, param1: MotionEvent, param2: number, param3: number): boolean;
}
