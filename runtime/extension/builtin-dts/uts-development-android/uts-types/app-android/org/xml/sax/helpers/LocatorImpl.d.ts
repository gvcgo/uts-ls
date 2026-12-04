import Class from '../../../../java/lang/Class';
import Locator from '../../../../org/xml/sax/Locator';
export default class LocatorImpl implements Locator {
    public static class: Class<LocatorImpl>;
    public constructor();
    public constructor(param0: Locator);
    public setColumnNumber(param0: number): void;
    public setLineNumber(param0: number): void;
    public getSystemId(): string;
    public getLineNumber(): number;
    public getPublicId(): string;
    public setSystemId(param0: string): void;
    public getColumnNumber(): number;
    public setPublicId(param0: string): void;
}
