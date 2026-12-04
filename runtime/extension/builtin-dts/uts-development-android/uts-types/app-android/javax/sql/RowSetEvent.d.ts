import RowSet from '../../javax/sql/RowSet';
import Class from '../../java/lang/Class';
import EventObject from '../../java/util/EventObject';
export default class RowSetEvent extends EventObject {
    public static class: Class<RowSetEvent>;
    public constructor(param0: RowSet);
}
