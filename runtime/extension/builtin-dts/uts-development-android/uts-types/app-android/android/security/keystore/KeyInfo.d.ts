import KeySpec from '../../../java/security/spec/KeySpec';
import Date from '../../../java/util/Date';
import Class from '../../../java/lang/Class';
export default class KeyInfo implements KeySpec {
    public static class: Class<KeyInfo>;
    public constructor();
    public isInsideSecureHardware(): boolean;
    public getPurposes(): number;
    public isUserAuthenticationRequirementEnforcedBySecureHardware(): boolean;
    public isTrustedUserPresenceRequired(): boolean;
    public getKeySize(): number;
    public getKeyValidityForConsumptionEnd(): Date;
    public getOrigin(): number;
    public isUserAuthenticationRequired(): boolean;
    public isUserAuthenticationValidWhileOnBody(): boolean;
    public getDigests(): string[];
    public getKeystoreAlias(): string;
    public getUserAuthenticationType(): number;
    public isUserConfirmationRequired(): boolean;
    public getSecurityLevel(): number;
    public getEncryptionPaddings(): string[];
    public getSignaturePaddings(): string[];
    public isInvalidatedByBiometricEnrollment(): boolean;
    public getRemainingUsageCount(): number;
    public getBlockModes(): string[];
    public getKeyValidityForOriginationEnd(): Date;
    public getKeyValidityStart(): Date;
    public getUserAuthenticationValidityDurationSeconds(): number;
}
