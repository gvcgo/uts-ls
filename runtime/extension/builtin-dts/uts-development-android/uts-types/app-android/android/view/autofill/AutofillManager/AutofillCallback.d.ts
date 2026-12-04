import View from '../../../../android/view/View';
import Class from '../../../../java/lang/Class';
export default class AutofillCallback {
    public static class: Class<AutofillCallback>;
    public static EVENT_INPUT_SHOWN: number;
    public static EVENT_INPUT_HIDDEN: number;
    public static EVENT_INPUT_UNAVAILABLE: number;
    public constructor();
    public onAutofillEvent(param0: View, param1: number): void;
    public onAutofillEvent(param0: View, param1: number, param2: number): void;
}
