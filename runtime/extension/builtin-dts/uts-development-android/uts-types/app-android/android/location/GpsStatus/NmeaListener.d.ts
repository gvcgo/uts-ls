import Class from '../../../java/lang/Class';
export default interface NmeaListener {
    onNmeaReceived(param0: number, param1: string): void;
}
