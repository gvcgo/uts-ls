import AuthenticationResult from '../../../../../androidx/core/hardware/fingerprint/FingerprintManagerCompat/AuthenticationResult';
import CharSequence from '../../../../../java/lang/CharSequence';
import Class from '../../../../../java/lang/Class';
export default class AuthenticationCallback {
    public static class: Class<AuthenticationCallback>;
    public constructor();
    public onAuthenticationError(param0: number, param1: CharSequence): void;
    public onAuthenticationHelp(param0: number, param1: CharSequence): void;
    public onAuthenticationSucceeded(param0: AuthenticationResult): void;
    public onAuthenticationFailed(): void;
}
