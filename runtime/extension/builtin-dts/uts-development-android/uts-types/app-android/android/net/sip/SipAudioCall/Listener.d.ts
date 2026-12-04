import Class from '../../../../java/lang/Class';
import SipAudioCall from '../../../../android/net/sip/SipAudioCall';
import SipProfile from '../../../../android/net/sip/SipProfile';
export default class Listener {
    public static class: Class<Listener>;
    public constructor();
    public onCallBusy(param0: SipAudioCall): void;
    public onCallEnded(param0: SipAudioCall): void;
    public onCallHeld(param0: SipAudioCall): void;
    public onChanged(param0: SipAudioCall): void;
    public onError(param0: SipAudioCall, param1: number, param2: string): void;
    public onReadyToCall(param0: SipAudioCall): void;
    public onCallEstablished(param0: SipAudioCall): void;
    public onCalling(param0: SipAudioCall): void;
    public onRinging(param0: SipAudioCall, param1: SipProfile): void;
    public onRingingBack(param0: SipAudioCall): void;
}
