import PreciseDataConnectionState from '../../../android/telephony/PreciseDataConnectionState';
import Class from '../../../java/lang/Class';
export default interface PreciseDataConnectionStateListener {
    onPreciseDataConnectionStateChanged(param0: PreciseDataConnectionState): void;
}
