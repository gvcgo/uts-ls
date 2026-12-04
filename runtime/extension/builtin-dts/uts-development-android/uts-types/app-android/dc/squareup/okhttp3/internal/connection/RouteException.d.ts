import IOException from '../../../../../java/io/IOException';
import Class from '../../../../../java/lang/Class';
import RuntimeException from '../../../../../java/lang/RuntimeException';
export default class RouteException extends RuntimeException {
    public static class: Class<RouteException>;
    public constructor(param0: IOException);
    public getFirstConnectException(): IOException;
    public getLastConnectException(): IOException;
    public addConnectException(param0: IOException): void;
}
