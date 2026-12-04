import BarringInfo from '../../../android/telephony/BarringInfo';
import Class from '../../../java/lang/Class';
export default interface BarringInfoListener {
    onBarringInfoChanged(param0: BarringInfo): void;
}
