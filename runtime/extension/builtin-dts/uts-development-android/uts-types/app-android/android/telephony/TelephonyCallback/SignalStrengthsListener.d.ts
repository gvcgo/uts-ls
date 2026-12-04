import SignalStrength from '../../../android/telephony/SignalStrength';
import Class from '../../../java/lang/Class';
export default interface SignalStrengthsListener {
    onSignalStrengthsChanged(param0: SignalStrength): void;
}
