import Class from '../../java/lang/Class';
export default class DriverPropertyInfo {
    public static class: Class<DriverPropertyInfo>;
    public description: string;
    public choices: string[];
    public name: string;
    public required: boolean;
    public value: string;
    public constructor(param0: string, param1: string);
}
