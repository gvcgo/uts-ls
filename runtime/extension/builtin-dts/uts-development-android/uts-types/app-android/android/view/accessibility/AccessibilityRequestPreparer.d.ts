import Bundle from '../../../android/os/Bundle';
import Message from '../../../android/os/Message';
import View from '../../../android/view/View';
import Class from '../../../java/lang/Class';
export default class AccessibilityRequestPreparer {
    public static class: Class<AccessibilityRequestPreparer>;
    public static REQUEST_TYPE_EXTRA_DATA: number;
    public constructor(param0: View, param1: number);
    public getView(): View;
    public onPrepareExtraData(param0: number, param1: string, param2: Bundle, param3: Message): void;
}
