import Context from '../../../../android/content/Context';
import BiometricPrompt from '../../../../android/hardware/biometrics/BiometricPrompt';
import CharSequence from '../../../../java/lang/CharSequence';
import Executor from '../../../../java/util/concurrent/Executor';
import OnClickListener from '../../../../android/content/DialogInterface/OnClickListener';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: Context);
    public setSubtitle(param0: CharSequence): Builder;
    public build(): BiometricPrompt;
    public setConfirmationRequired(param0: boolean): Builder;
    public setDeviceCredentialAllowed(param0: boolean): Builder;
    public setAllowedAuthenticators(param0: number): Builder;
    public setDescription(param0: CharSequence): Builder;
    public setTitle(param0: CharSequence): Builder;
    public setNegativeButton(param0: CharSequence, param1: Executor, param2: OnClickListener): Builder;
}
