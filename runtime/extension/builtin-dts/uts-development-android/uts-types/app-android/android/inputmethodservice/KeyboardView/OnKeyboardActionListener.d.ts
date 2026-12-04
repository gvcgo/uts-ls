import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default interface OnKeyboardActionListener {
    onPress(param0: number): void;
    swipeDown(): void;
    swipeUp(): void;
    onText(param0: CharSequence): void;
    onRelease(param0: number): void;
    swipeLeft(): void;
    swipeRight(): void;
    onKey(param0: number, param1: number[]): void;
}
