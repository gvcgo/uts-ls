import IntentSender from '../../../android/content/IntentSender';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default class Callback {
    public static class: Class<Callback>;
    public constructor();
    public onDeviceFound(param0: IntentSender): void;
    public onFailure(param0: CharSequence): void;
}
