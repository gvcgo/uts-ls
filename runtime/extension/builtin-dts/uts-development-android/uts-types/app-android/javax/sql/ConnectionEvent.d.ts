import SQLException from '../../java/sql/SQLException';
import Class from '../../java/lang/Class';
import PooledConnection from '../../javax/sql/PooledConnection';
import EventObject from '../../java/util/EventObject';
export default class ConnectionEvent extends EventObject {
    public static class: Class<ConnectionEvent>;
    public constructor(param0: PooledConnection, param1: SQLException);
    public constructor(param0: PooledConnection);
    public getSQLException(): SQLException;
}
