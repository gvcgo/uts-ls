import CommonDataSource from '../../javax/sql/CommonDataSource';
import Class from '../../java/lang/Class';
import PooledConnection from '../../javax/sql/PooledConnection';
export default interface ConnectionPoolDataSource extends CommonDataSource {
    getPooledConnection(): PooledConnection;
    getPooledConnection(param0: string, param1: string): PooledConnection;
}
