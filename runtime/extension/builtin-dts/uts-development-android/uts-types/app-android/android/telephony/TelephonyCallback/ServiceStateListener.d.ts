import ServiceState from '../../../android/telephony/ServiceState';
import Class from '../../../java/lang/Class';
export default interface ServiceStateListener {
    onServiceStateChanged(param0: ServiceState): void;
}
