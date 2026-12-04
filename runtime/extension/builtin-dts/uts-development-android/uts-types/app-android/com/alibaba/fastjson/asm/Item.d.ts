import Class from '../../../../java/lang/Class';
export default class Item {
    public static class: Class<Item>;
    public hashCode: number;
    public strVal2: string;
    public intVal: number;
    public strVal3: string;
    public next: Item;
    public strVal1: string;
    public type: number;
    public longVal: number;
    public index: number;
    public constructor(param0: number, param1: Item);
    public constructor();
    public set(param0: number): void;
    public isEqualTo(param0: Item): boolean;
    public set(param0: number, param1: string, param2: string, param3: string): void;
}
