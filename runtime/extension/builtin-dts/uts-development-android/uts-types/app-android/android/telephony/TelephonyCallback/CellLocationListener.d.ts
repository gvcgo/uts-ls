import CellLocation from '../../../android/telephony/CellLocation';
import Class from '../../../java/lang/Class';
export default interface CellLocationListener {
    onCellLocationChanged(param0: CellLocation): void;
}
