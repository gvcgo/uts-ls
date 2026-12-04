import Class from '../../../../java/lang/Class';
export default class PortInfo {
    public static class: Class<PortInfo>;
    public static TYPE_INPUT: number;
    public static TYPE_OUTPUT: number;
    public constructor();
    public getPortNumber(): number;
    public getName(): string;
    public getType(): number;
}
