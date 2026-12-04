import SQLException from '../../java/sql/SQLException';
import Class from '../../java/lang/Class';
import PooledConnection from '../../javax/sql/PooledConnection';
import PreparedStatement from '../../java/sql/PreparedStatement';
import EventObject from '../../java/util/EventObject';
export default class StatementEvent extends EventObject {
    public static class: Class<StatementEvent>;
    public constructor(param0: PooledConnection, param1: PreparedStatement, param2: SQLException);
    public constructor(param0: PooledConnection, param1: PreparedStatement);
    public getSQLException(): SQLException;
    public getStatement(): PreparedStatement;
}
