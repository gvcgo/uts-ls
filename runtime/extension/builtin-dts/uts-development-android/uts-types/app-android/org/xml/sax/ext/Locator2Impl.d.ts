import LocatorImpl from '../../../../org/xml/sax/helpers/LocatorImpl';
import Locator2 from '../../../../org/xml/sax/ext/Locator2';
import Class from '../../../../java/lang/Class';
import Locator from '../../../../org/xml/sax/Locator';
export default class Locator2Impl extends LocatorImpl implements Locator2 {
    public static class: Class<Locator2Impl>;
    public constructor();
    public constructor(param0: Locator);
    public getEncoding(): string;
    public setEncoding(param0: string): void;
    public getXMLVersion(): string;
    public setXMLVersion(param0: string): void;
}
