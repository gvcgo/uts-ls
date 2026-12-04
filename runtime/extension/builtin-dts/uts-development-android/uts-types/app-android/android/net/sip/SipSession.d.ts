import Listener from '../../../android/net/sip/SipSession/Listener';
import Class from '../../../java/lang/Class';
import SipProfile from '../../../android/net/sip/SipProfile';
import State from '../../../android/net/sip/SipSession/State';
export default class SipSession {
    public static class: Class<SipSession>;
    static Listener: typeof Listener;
    static State: typeof State;
    public constructor();
    public makeCall(param0: SipProfile, param1: string, param2: number): void;
    public endCall(): void;
    public getLocalProfile(): SipProfile;
    public setListener(param0: Listener): void;
    public answerCall(param0: string, param1: number): void;
    public unregister(): void;
    public getCallId(): string;
    public getPeerProfile(): SipProfile;
    public getState(): number;
    public getLocalIp(): string;
    public isInCall(): boolean;
    public register(param0: number): void;
    public changeCall(param0: string, param1: number): void;
}
