import Class from '../../../java/lang/Class';
export default interface Result {
    static PI_ENABLE_OUTPUT_ESCAPING: string;
    static PI_DISABLE_OUTPUT_ESCAPING: string;
    getSystemId(): string;
    setSystemId(param0: string): void;
}
