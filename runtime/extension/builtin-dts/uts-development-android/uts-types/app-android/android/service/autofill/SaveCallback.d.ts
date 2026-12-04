import IntentSender from '../../../android/content/IntentSender';
import CharSequence from '../../../java/lang/CharSequence';
import Class from '../../../java/lang/Class';
export default class SaveCallback {
    public static class: Class<SaveCallback>;
    public constructor();
    public onSuccess(param0: IntentSender): void;
    public onFailure(param0: CharSequence): void;
    public onSuccess(): void;
}
