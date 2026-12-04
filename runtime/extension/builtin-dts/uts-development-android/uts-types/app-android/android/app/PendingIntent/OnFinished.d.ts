import Bundle from '../../../android/os/Bundle';
import Intent from '../../../android/content/Intent';
import Class from '../../../java/lang/Class';
import PendingIntent from '../../../android/app/PendingIntent';
export default interface OnFinished {
    onSendFinished(param0: PendingIntent, param1: Intent, param2: number, param3: string, param4: Bundle): void;
}
