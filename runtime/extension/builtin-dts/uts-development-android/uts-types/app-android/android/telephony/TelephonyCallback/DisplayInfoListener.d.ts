import TelephonyDisplayInfo from '../../../android/telephony/TelephonyDisplayInfo';
import Class from '../../../java/lang/Class';
export default interface DisplayInfoListener {
    onDisplayInfoChanged(param0: TelephonyDisplayInfo): void;
}
