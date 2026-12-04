import Connection from '../../java/sql/Connection';
import Properties from '../../java/util/Properties';
import DriverPropertyInfo from '../../java/sql/DriverPropertyInfo';
import Class from '../../java/lang/Class';
export default interface Driver {
    getMinorVersion(): number;
    getMajorVersion(): number;
    connect(param0: string, param1: Properties): Connection;
    jdbcCompliant(): boolean;
    acceptsURL(param0: string): boolean;
    getPropertyInfo(param0: string, param1: Properties): DriverPropertyInfo[];
}
