import SipSession from '../../../../android/net/sip/SipSession';
import Class from '../../../../java/lang/Class';
import SipProfile from '../../../../android/net/sip/SipProfile';
export default class Listener {
    public static class: Class<Listener>;
    public constructor();
    public onError(param0: SipSession, param1: number, param2: string): void;
    public onRegistrationFailed(param0: SipSession, param1: number, param2: string): void;
    public onRegistrationTimeout(param0: SipSession): void;
    public onRegistering(param0: SipSession): void;
    public onCallEnded(param0: SipSession): void;
    public onRinging(param0: SipSession, param1: SipProfile, param2: string): void;
    public onRingingBack(param0: SipSession): void;
    public onCallChangeFailed(param0: SipSession, param1: number, param2: string): void;
    public onCallEstablished(param0: SipSession, param1: string): void;
    public onCallBusy(param0: SipSession): void;
    public onRegistrationDone(param0: SipSession, param1: number): void;
    public onCalling(param0: SipSession): void;
}
