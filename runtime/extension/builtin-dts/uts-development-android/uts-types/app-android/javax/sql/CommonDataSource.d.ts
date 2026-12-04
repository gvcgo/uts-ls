import PrintWriter from '../../java/io/PrintWriter';
import Class from '../../java/lang/Class';
import Logger from '../../java/util/logging/Logger';
export default interface CommonDataSource {
    getParentLogger(): Logger;
    getLogWriter(): PrintWriter;
    getLoginTimeout(): number;
    setLoginTimeout(param0: number): void;
    setLogWriter(param0: PrintWriter): void;
}
