import IntentSender from '../../../android/content/IntentSender';
import Bundle from '../../../android/os/Bundle';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
export default interface OnFinished {
    onSendFinished(param0: IntentSender, param1: Intent, param2: number, param3: string, param4: Bundle): void;
}
