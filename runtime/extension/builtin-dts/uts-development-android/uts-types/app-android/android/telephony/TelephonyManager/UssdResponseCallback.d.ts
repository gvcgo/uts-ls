import CharSequence from '../../../java/lang/CharSequence';
import TelephonyManager from '../../../android/telephony/TelephonyManager';
import Class from '../../../java/lang/Class';
export default class UssdResponseCallback {
    public static class: Class<UssdResponseCallback>;
    public constructor();
    public onReceiveUssdResponseFailed(param0: TelephonyManager, param1: string, param2: number): void;
    public onReceiveUssdResponse(param0: TelephonyManager, param1: string, param2: CharSequence): void;
}
