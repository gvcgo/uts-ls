import Class from '../../../../java/lang/Class';
import ImsReasonInfo from '../../../../android/telephony/ims/ImsReasonInfo';
import ImsRegistrationAttributes from '../../../../android/telephony/ims/ImsRegistrationAttributes';
export default class RegistrationCallback {
    public static class: Class<RegistrationCallback>;
    public constructor();
    public onTechnologyChangeFailed(param0: number, param1: ImsReasonInfo): void;
    public onRegistered(param0: ImsRegistrationAttributes): void;
    public onRegistering(param0: number): void;
    public onRegistered(param0: number): void;
    public onUnregistered(param0: ImsReasonInfo): void;
    public onRegistering(param0: ImsRegistrationAttributes): void;
}
