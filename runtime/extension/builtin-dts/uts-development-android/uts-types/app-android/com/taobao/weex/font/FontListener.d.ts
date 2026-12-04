import Class from '../../../../java/lang/Class';
export default interface FontListener {
    onFontLoad(param0: string, param1: string, param2: string): void;
    onAddFontRule(param0: string, param1: string, param2: string): void;
}
