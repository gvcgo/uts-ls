import KeyProtection from '../../../../android/security/keystore/KeyProtection';
import Date from '../../../../java/util/Date';
import Class from '../../../../java/lang/Class';
export default class Builder {
    public static class: Class<Builder>;
    public constructor(param0: number);
    public setUserAuthenticationValidityDurationSeconds(param0: number): Builder;
    public setDigests(param0: string[]): Builder;
    public setEncryptionPaddings(param0: string[]): Builder;
    public setUserPresenceRequired(param0: boolean): Builder;
    public setInvalidatedByBiometricEnrollment(param0: boolean): Builder;
    public setKeyValidityForOriginationEnd(param0: Date): Builder;
    public setUserConfirmationRequired(param0: boolean): Builder;
    public setUserAuthenticationValidWhileOnBody(param0: boolean): Builder;
    public setSignaturePaddings(param0: string[]): Builder;
    public setUnlockedDeviceRequired(param0: boolean): Builder;
    public build(): KeyProtection;
    public setKeyValidityStart(param0: Date): Builder;
    public setUserAuthenticationParameters(param0: number, param1: number): Builder;
    public setMaxUsageCount(param0: number): Builder;
    public setKeyValidityEnd(param0: Date): Builder;
    public setKeyValidityForConsumptionEnd(param0: Date): Builder;
    public setRandomizedEncryptionRequired(param0: boolean): Builder;
    public setIsStrongBoxBacked(param0: boolean): Builder;
    public setBlockModes(param0: string[]): Builder;
    public setUserAuthenticationRequired(param0: boolean): Builder;
}
