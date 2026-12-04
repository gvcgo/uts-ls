import Class from '../../../java/lang/Class';
export default interface SipRegistrationListener {
    onRegistering(param0: string): void;
    onRegistrationFailed(param0: string, param1: number, param2: string): void;
    onRegistrationDone(param0: string, param1: number): void;
}
