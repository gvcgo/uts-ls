import PrintStream from '../../java/io/PrintStream';
import PrintWriter from '../../java/io/PrintWriter';
import Connection from '../../java/sql/Connection';
import Properties from '../../java/util/Properties';
import Enumeration from '../../java/util/Enumeration';
import Driver from '../../java/sql/Driver';
import Class from '../../java/lang/Class';
export default class DriverManager {
    public static class: Class<DriverManager>;
    public static getDriver(param0: string): Driver;
    public static getLoginTimeout(): number;
    public static getDrivers(): Enumeration<any>;
    public static getLogStream(): PrintStream;
    public static getConnection(param0: string, param1: Properties): Connection;
    public static getLogWriter(): PrintWriter;
    public static getConnection(param0: string, param1: string, param2: string): Connection;
    public static setLoginTimeout(param0: number): void;
    public static setLogStream(param0: PrintStream): void;
    public static deregisterDriver(param0: Driver): void;
    public static setLogWriter(param0: PrintWriter): void;
    public static registerDriver(param0: Driver): void;
    public static println(param0: string): void;
    public static getConnection(param0: string): Connection;
}
