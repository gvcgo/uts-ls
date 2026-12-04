import Connection from '../../java/sql/Connection';
import Wrapper from '../../java/sql/Wrapper';
import CommonDataSource from '../../javax/sql/CommonDataSource';
import Class from '../../java/lang/Class';
export default interface DataSource extends CommonDataSource, Wrapper {
    getConnection(): Connection;
    getConnection(param0: string, param1: string): Connection;
}
