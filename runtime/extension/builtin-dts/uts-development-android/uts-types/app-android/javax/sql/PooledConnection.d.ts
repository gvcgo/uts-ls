import StatementEventListener from '../../javax/sql/StatementEventListener';
import Connection from '../../java/sql/Connection';
import Class from '../../java/lang/Class';
import ConnectionEventListener from '../../javax/sql/ConnectionEventListener';
export default interface PooledConnection {
    getConnection(): Connection;
    removeStatementEventListener(param0: StatementEventListener): void;
    addStatementEventListener(param0: StatementEventListener): void;
    addConnectionEventListener(param0: ConnectionEventListener): void;
    close(): void;
    removeConnectionEventListener(param0: ConnectionEventListener): void;
}
