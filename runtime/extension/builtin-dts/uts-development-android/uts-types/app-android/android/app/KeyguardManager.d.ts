import OnKeyguardExitResult from '../../android/app/KeyguardManager/OnKeyguardExitResult';
import KeyguardLock from '../../android/app/KeyguardManager/KeyguardLock';
import CharSequence from '../../java/lang/CharSequence';
import KeyguardDismissCallback from '../../android/app/KeyguardManager/KeyguardDismissCallback';
import Intent from '../../android/content/Intent';
import Class from '../../java/lang/Class';
import Activity from '../../android/app/Activity';
export default class KeyguardManager {
    public static class: Class<KeyguardManager>;
    static OnKeyguardExitResult: typeof OnKeyguardExitResult;
    static KeyguardDismissCallback: typeof KeyguardDismissCallback;
    public constructor();
    public inKeyguardRestrictedInputMode(): boolean;
    public isDeviceLocked(): boolean;
    public isDeviceSecure(): boolean;
    public newKeyguardLock(param0: string): KeyguardLock;
    public createConfirmDeviceCredentialIntent(param0: CharSequence, param1: CharSequence): Intent;
    public exitKeyguardSecurely(param0: OnKeyguardExitResult): void;
    public requestDismissKeyguard(param0: Activity, param1: KeyguardDismissCallback): void;
    public isKeyguardLocked(): boolean;
    public isKeyguardSecure(): boolean;
}
