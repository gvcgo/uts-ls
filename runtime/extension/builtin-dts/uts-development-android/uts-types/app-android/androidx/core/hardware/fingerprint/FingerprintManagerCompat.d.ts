import Context from '../../../../android/content/Context';
import CancellationSignal from '../../../../androidx/core/os/CancellationSignal';
import AuthenticationCallback from '../../../../androidx/core/hardware/fingerprint/FingerprintManagerCompat/AuthenticationCallback';
import FingerprintManager from '../../../../android/hardware/fingerprint/FingerprintManager';
import AuthenticationCallback from '../../../../android/hardware/fingerprint/FingerprintManager/AuthenticationCallback';
import AuthenticationResult from '../../../../androidx/core/hardware/fingerprint/FingerprintManagerCompat/AuthenticationResult';
import CryptoObject from '../../../../android/hardware/fingerprint/FingerprintManager/CryptoObject';
import Handler from '../../../../android/os/Handler';
import CryptoObject from '../../../../androidx/core/hardware/fingerprint/FingerprintManagerCompat/CryptoObject';
import Class from '../../../../java/lang/Class';
export default class FingerprintManagerCompat {
    public static class: Class<FingerprintManagerCompat>;
    static AuthenticationCallback: typeof AuthenticationCallback;
    static AuthenticationResult: typeof AuthenticationResult;
    static CryptoObject: typeof CryptoObject;
    public hasEnrolledFingerprints(): boolean;
    public isHardwareDetected(): boolean;
    public authenticate(param0: CryptoObject, param1: number, param2: CancellationSignal, param3: AuthenticationCallback, param4: Handler): void;
    public static unwrapCryptoObject(param0: CryptoObject): CryptoObject;
    public static from(param0: Context): FingerprintManagerCompat;
}
