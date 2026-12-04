import Class from '../../../java/lang/Class';
export default interface Locator {
    getSystemId(): string;
    getLineNumber(): number;
    getPublicId(): string;
    getColumnNumber(): number;
}
