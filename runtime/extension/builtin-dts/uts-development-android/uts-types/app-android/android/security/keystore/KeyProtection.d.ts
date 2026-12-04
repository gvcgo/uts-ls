import Date from '../../../java/util/Date';
import ProtectionParameter from '../../../java/security/KeyStore/ProtectionParameter';
import Builder from '../../../android/security/keystore/KeyProtection/Builder';
import Class from '../../../java/lang/Class';
export default class KeyProtection implements ProtectionParameter {
    public static class: Class<KeyProtection>;
    static Builder: typeof Builder;
    public getPurposes(): number;
    public isDigestsSpecified(): boolean;
    public getKeyValidityForConsumptionEnd(): Date;
    public isUserAuthenticationRequired(): boolean;
    public isUserAuthenticationValidWhileOnBody(): boolean;
    public isUnlockedDeviceRequired(): boolean;
    public getDigests(): string[];
    public getUserAuthenticationType(): number;
    public isUserConfirmationRequired(): boolean;
    public getMaxUsageCount(): number;
    public getEncryptionPaddings(): string[];
    public getSignaturePaddings(): string[];
    public isInvalidatedByBiometricEnrollment(): boolean;
    public getBlockModes(): string[];
    public isRandomizedEncryptionRequired(): boolean;
    public getKeyValidityForOriginationEnd(): Date;
    public getKeyValidityStart(): Date;
    public getUserAuthenticationValidityDurationSeconds(): number;
    public isUserPresenceRequired(): boolean;
}
