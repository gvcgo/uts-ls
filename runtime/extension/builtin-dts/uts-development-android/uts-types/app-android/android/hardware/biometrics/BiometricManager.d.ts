import Strings from '../../../android/hardware/biometrics/BiometricManager/Strings';
import Authenticators from '../../../android/hardware/biometrics/BiometricManager/Authenticators';
import Class from '../../../java/lang/Class';
export default class BiometricManager {
    public static class: Class<BiometricManager>;
    public static BIOMETRIC_ERROR_HW_UNAVAILABLE: number;
    public static BIOMETRIC_ERROR_NONE_ENROLLED: number;
    public static BIOMETRIC_ERROR_SECURITY_UPDATE_REQUIRED: number;
    public static BIOMETRIC_ERROR_NO_HARDWARE: number;
    public static BIOMETRIC_SUCCESS: number;
    static Strings: typeof Strings;
    static Authenticators: typeof Authenticators;
    public constructor();
    public canAuthenticate(param0: number): number;
    public canAuthenticate(): number;
    public getStrings(param0: number): Strings;
}
