import SAXException from '../../../org/xml/sax/SAXException';
import Class from '../../../java/lang/Class';
import Locator from '../../../org/xml/sax/Locator';
import Exception from '../../../java/lang/Exception';
export default class SAXParseException extends SAXException {
    public static class: Class<SAXParseException>;
    public constructor(param0: string, param1: Locator);
    public constructor(param0: string, param1: string, param2: string, param3: number, param4: number, param5: Exception);
    public constructor(param0: string, param1: string, param2: string, param3: number, param4: number);
    public constructor(param0: string, param1: Locator, param2: Exception);
    public getSystemId(): string;
    public getLineNumber(): number;
    public getPublicId(): string;
    public getColumnNumber(): number;
}
