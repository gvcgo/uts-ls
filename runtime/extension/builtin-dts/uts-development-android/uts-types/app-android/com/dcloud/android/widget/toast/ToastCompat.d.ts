import Context from '../../../../../android/content/Context';
import CharSequence from '../../../../../java/lang/CharSequence';
import Toast from '../../../../../android/widget/Toast';
import View from '../../../../../android/view/View';
import Class from '../../../../../java/lang/Class';
export default class ToastCompat extends Toast {
    public static class: Class<ToastCompat>;
    public constructor(param0: Context);
    public setGravity(param0: number, param1: number, param2: number): void;
    public getView(): View;
    public getYOffset(): number;
    public getDuration(): number;
    public getHorizontalMargin(): number;
    public setText(param0: number): void;
    public getBaseToast(): Toast;
    public setText(param0: CharSequence): void;
    public setView(param0: View): void;
    public setDuration(param0: number): void;
    public setMargin(param0: number, param1: number): void;
    public getGravity(): number;
    public getVerticalMargin(): number;
    public getXOffset(): number;
    public show(): void;
    public static makeText(param0: Context, param1: CharSequence, param2: number): ToastCompat;
    public static makeText(param0: Context, param1: number, param2: number): ToastCompat;
}
