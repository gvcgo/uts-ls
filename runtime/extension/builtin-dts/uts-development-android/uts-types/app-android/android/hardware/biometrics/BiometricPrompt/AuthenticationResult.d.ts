import CryptoObject from '../../../../android/hardware/biometrics/BiometricPrompt/CryptoObject';
import Class from '../../../../java/lang/Class';
export default class AuthenticationResult {
    public static class: Class<AuthenticationResult>;
    public constructor();
    public getAuthenticationType(): number;
    public getCryptoObject(): CryptoObject;
}
