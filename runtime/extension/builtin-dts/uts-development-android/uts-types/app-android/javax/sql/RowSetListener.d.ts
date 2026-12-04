import EventListener from '../../java/util/EventListener';
import RowSetEvent from '../../javax/sql/RowSetEvent';
import Class from '../../java/lang/Class';
export default interface RowSetListener extends EventListener {
    cursorMoved(param0: RowSetEvent): void;
    rowSetChanged(param0: RowSetEvent): void;
    rowChanged(param0: RowSetEvent): void;
}
