import PrintWriter from '../../../java/io/PrintWriter';
import Throwable from '../../../java/lang/Throwable';
import PrintStream from '../../../java/io/PrintStream';
import Class from '../../../java/lang/Class';
import Exception from '../../../java/lang/Exception';
import XmlPullParser from '../../../org/xmlpull/v1/XmlPullParser';
export default class XmlPullParserException extends Exception {
    public static class: Class<XmlPullParserException>;
    protected detail: Throwable;
    protected column: number;
    protected row: number;
    public constructor(param0: string, param1: XmlPullParser, param2: Throwable);
    public constructor(param0: string);
    public printStackTrace(param0: PrintWriter): void;
    public getDetail(): Throwable;
    public getLineNumber(): number;
    public getColumnNumber(): number;
    public printStackTrace(): void;
    public printStackTrace(param0: PrintStream): void;
}
