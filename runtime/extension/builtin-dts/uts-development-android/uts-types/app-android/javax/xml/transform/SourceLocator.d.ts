import Class from '../../../java/lang/Class';
export default interface SourceLocator {
    getSystemId(): string;
    getLineNumber(): number;
    getPublicId(): string;
    getColumnNumber(): number;
}
