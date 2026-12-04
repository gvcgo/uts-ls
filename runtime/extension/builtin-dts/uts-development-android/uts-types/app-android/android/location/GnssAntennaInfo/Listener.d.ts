import List from '../../../java/util/List';
import Class from '../../../java/lang/Class';
export default interface Listener {
    onGnssAntennaInfoReceived(param0: List<any>): void;
}
