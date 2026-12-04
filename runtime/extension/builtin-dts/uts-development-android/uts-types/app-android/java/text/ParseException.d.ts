import Class from '../../java/lang/Class';
import Exception from '../../java/lang/Exception';
export default class ParseException extends Exception {
    public static class: Class<ParseException>;
    public constructor(param0: string, param1: number);
    public getErrorOffset(): number;
}
