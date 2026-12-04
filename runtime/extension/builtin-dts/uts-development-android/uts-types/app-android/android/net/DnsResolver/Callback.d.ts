import DnsException from '../../../android/net/DnsResolver/DnsException';
import Object from '../../../java/lang/Object';
import Class from '../../../java/lang/Class';
export default interface Callback<T> {
    onAnswer(param0: Object, param1: number): void;
    onError(param0: DnsException): void;
}
