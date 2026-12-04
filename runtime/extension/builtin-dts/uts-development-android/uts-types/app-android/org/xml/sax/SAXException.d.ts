import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
export default class SAXException extends Exception {
    public static class: Class<SAXException>;
    public constructor();
    public constructor(param0: Exception);
    public constructor(param0: string, param1: Exception);
    public constructor(param0: string);
    public toString(): string;
    public getException(): Exception;
    public getMessage(): string;
}
